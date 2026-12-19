"""Local audit, run with pandas and numpy from repository root."""
from pathlib import Path
import pandas as pd
import numpy as np
import json

u = Path('update_materials')
def raw(name):
    f = name+'.csv'
    src = u/'raw_data'/f
    assert not (Path('public/data')/f).exists() or src.read_bytes()==(Path('public/data')/f).read_bytes()
    return pd.read_csv(src)

c = raw('Customer Data').set_index('Customer_ID')
t = raw('Transactions Data')
for key in ['Payment','Category']:
    assert t[key+'_Code'].isin(raw(key+' Code')[key+'_Code']).all()
assert len(c)==45000 and t.Transaction_Type.value_counts().to_dict()==dict(Sale=399304,Return=44814)
assert t.Customer_ID.isin(c.index).all()
end = c.Credit_Card_Closed_Date.fillna('9999')
assert [(end=='9999').sum(),(end<'2024-08').sum(),c.Credit_Card_Open_Date.isna().sum()]==[37336,1704,6836]
assert end.between('2024-08-01','2026-07-31').sum()==5815
assert end.between('2026-08-01','9998').sum()==145
assert c.Credit_Card_Open_Date[end=='9999'].count()==30500
assert len(t)==444118
t = t.join(c,on='Customer_ID')
t = t[t.Transaction_Date.between(t.Credit_Card_Open_Date,t.Credit_Card_Closed_Date.fillna('9999'))].copy()
assert len(t)==261418
t['year']=np.where(t.Transaction_Date<'2025-08',25,26)
t['month']=t.Transaction_Date.str[:7]
t['net']=t.Transaction_Amount.where(t.Transaction_Type=='Sale',-t.Transaction_Amount)
t['hsic']=t.net.where(t.Payment_Code==3,0)
p=Path('public/data/customer_level_segments.csv')
s=pd.read_csv(u/p).set_index('Customer_ID')
out=pd.read_csv(p).set_index('Customer_ID')
assert c.index.is_unique and s.index.is_unique and out.index.is_unique
assert set(s.Segment_Code)==set("ABCDEF")
for frame in [s,out]:
    frame.Strategy_Name=frame.Strategy_Name.replace({'Green Light':'Green Light, Then Reward'})
pd.testing.assert_frame_equal(s,out)
assert len(s)==20779 and s.groupby(['Segment_Code','Membership_Type']).size().tolist()==[1097,1557,836,1261,944,1341,708,1014,1932,2898,2916,4275]
assert c.loc[s.index].Membership_Type.equals(s.Membership_Type)
annual=t.groupby(['Customer_ID','year']).net.sum().unstack()
assert set(annual[(annual>.001).all(axis=1)].index)==set(s.index)
for y in [25,26]:
    np.testing.assert_allclose(annual.loc[s.index,y],s[f'FY{y}_Net_Spend'],atol=.011)
t=t.join(s.Segment_Code,on='Customer_ID',how='inner')
g=s.Segment_Code
assert g[end.loc[s.index]!='9999'].value_counts().to_dict()==dict(A=192,B=148,C=178,D=46,E=394,F=511)
assert g.isin(list('ABCD')).sum()==8758 and g.isin(['A','B']).sum()==4751
mix=t[t.Segment_Code.isin(list('ABCD'))].groupby(['Payment_Code','year']).net.sum().unstack()
mix=mix/mix.sum()*100
print(mix.round(2))
np.testing.assert_allclose(mix,[[6.54,11.36],[6.50,12.26],[48.88,9.59],[13.93,26.42],[24.14,40.37]],atol=.0051)
e=s[g=='E']
z=e[['FY25_HSIC_SoW_Pct','FY26_HSIC_SoW_Pct']]==0
assert (z.all(axis=1).sum(),z.iloc[:,1].sum())==(3531,4155)
sales=t[(t.Segment_Code=='E')&(t.hsic>0)]
assert [4830-sales.Customer_ID.nunique(),4830-sales[sales.year==26].Customer_ID.nunique()]==[3253,4014]
sp=e.loc[end.loc[e.index]=='9999'].FY26_Net_Spend
counts=np.bincount(np.select([sp<5400,sp<10600,sp<=17200],[0,1,2],3))
assert counts.tolist()==[1338,1135,1026,937] and counts@[0,5,8,12]==25127
data=json.loads(Path('lib/data/analytics-data.json').read_text(encoding='utf-8-sig'))
pts=pd.DataFrame(data['FINAL_DATA']['monthlyHsicSowByGroup'])
monthly=t.groupby([t.Segment_Code.map(dict(D=1,A=2,B=2,C=3,E=4,F=5)),'month'])[['hsic','net']].sum()
assert (g.isin(list('ABCD'))==(s.SoW_Change_pp<=-10)).all()
assert len(data['DATA_EXPLORER_SAMPLES']['segments'])==300
print('45,000 master / 444,118 rows / 261,418 eligible / 20,779 fixed / 8,758 decliners')
print('E open tiers', counts, 'full ceiling 25,127')
assert pts.group.unique().tolist()==['1 Welcome Back','2 Shop With Confidence','3 One Lane','4 Green Light','Healthy (no action)']
assert pts.groupby('group').size().eq(24).all()
assert len(pts)==120 and pts.month.tolist()==list(pd.period_range('2024-08',periods=24,freq='M').astype(str))*5
np.testing.assert_allclose(pts.hsicSowPct,monthly.hsic/monthly.net*100,atol=.05001)
print('Verified fixed cohort, payment mix, E tiers and monthly shares')
