"""Historical series for an explanatory dashboard, not a point-in-time backtest."""
from datetime import date, timedelta
from calendar import monthrange
from collections import defaultdict
import math


def month_key(d):
    return str(d)[:7]


def quarter_key(d):
    d=date.fromisoformat(str(d)[:10]); return f'{d.year}-Q{(d.month-1)//3+1}'


def quarter_end(key):
    y,q=key.split('-Q'); m=int(q)*3; return date(int(y),m,monthrange(int(y),m)[1])


def months(rows):
    """Last observed row per month; never forward-fill."""
    return list({month_key(d):[str(d),round(v,5)] for d,v in sorted(rows)}.values())


def yoy(rows, frequency):
    """Exact observation period a year earlier, not nth nonmissing row."""
    key=quarter_key if frequency=='quarterly' else month_key
    data={key(d):(str(d),v) for d,v in sorted(rows)}
    out=[]
    for period,(d,v) in data.items():
        prior=str(int(period[:4])-1)+period[4:]
        if prior in data and data[prior][1]>0:
            out.append([d,round((v/data[prior][1]-1)*100,5)])
    return out


def market_history(rows):
    from collectors.market_cycle import metrics, classify
    endpoints={month_key(d):i for i,(d,_) in enumerate(rows)}
    out=[]
    for i in endpoints.values():
        d,v=rows[i]; m=metrics(rows[:i+1],date.fromisoformat(d)+timedelta(days=1))
        phase,_=classify(m)
        out.append({'date':d,'close':round(v,5),'ma200':round(v/(1+m['ma200_gap']/100),5) if 'ma200_gap' in m else None,'dd':round(m['dd'],5) if 'dd' in m else None,'phase':phase})
    return out


def quarterly_comparison(price_rows, gdp_rows, m2_rows, today):
    """Align completed quarters by period, not release dates. GDP is revised nominal GDP.
    M2 = average of three monthly observations; stock = last trading close in quarter.
    Only periods with all three observed; never fill gaps with fabricated estimates.
    """
    price={quarter_key(d):(date.fromisoformat(d),v) for d,v in sorted(price_rows)}
    gdp={quarter_key(d):v for d,v in sorted(gdp_rows)}
    m2=defaultdict(dict)
    for d,v in sorted(m2_rows): m2[quarter_key(d)][month_key(d)]=v
    out=[]
    for k in sorted(price.keys() & gdp.keys() & m2.keys()):
        end=quarter_end(k); day,p=price[k]; vals=list(m2[k].values())
        if end>=today or (end-day).days>7 or len(vals)!=3 or min(p,gdp[k],*vals)<=0: continue
        out.append({'date':end.isoformat(),'price':round(p,5),'gdp':round(gdp[k],5),'m2':round(sum(vals)/3,5)})
    return out
