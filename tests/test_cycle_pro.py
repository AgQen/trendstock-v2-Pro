import json, tempfile, unittest
from datetime import date,timedelta
from pathlib import Path
from unittest.mock import patch
from collectors.cycle_history import yoy, months, market_history, quarterly_comparison
from collectors.market_cycle import build, macro_series
from llm.cycle_context import load_cycle_context

class CycleProTests(unittest.TestCase):
    def test_yoy_exact_period_and_missing(self):
        self.assertEqual(yoy([('2024-01-01',100),('2025-01-01',110),('2025-02-01',112)],'monthly'),[['2025-01-01',10.0]])
        self.assertEqual(yoy([('2024-01-01',100),('2025-01-01',104)],'quarterly'),[['2025-01-01',4.0]])
    def test_month_end_and_negative_rates(self):
        self.assertEqual(months([('2025-01-15',-1),('2025-01-31',-2),('2025-02-28',0)]),[['2025-01-31',-2],['2025-02-28',0]])
    def test_quarter_no_incomplete_or_missing(self):
        p=[('2025-03-31',100),('2025-06-30',110),('2025-09-30',120)]
        g=[('2025-01-01',200),('2025-04-01',220),('2025-07-01',240)]
        m=[('2025-01-01',100),('2025-02-01',110),('2025-03-01',120),('2025-04-01',130),('2025-06-01',140),('2025-07-01',150),('2025-08-01',160),('2025-09-01',170)]
        self.assertEqual(quarterly_comparison(p,g,m,date(2025,9,30)),[{'date':'2025-03-31','price':100,'gdp':200,'m2':110.0}])
    def test_history_does_not_use_future_prices(self):
        start=date(2024,1,1); rows=[((start+timedelta(days=i)).isoformat(),100+i/10) for i in range(365)]
        a=market_history(rows); b=market_history(rows+ [('2025-01-01',2)])
        self.assertEqual(a,b[:-1]);self.assertEqual(a[0]['phase'],'unknown');self.assertIsNotNone(a[-1]['ma200'])
    def test_fred_csv_and_yoy(self):
        from io import BytesIO
        with patch('collectors.market_cycle.urlopen',return_value=BytesIO(b'observation_date,M2SL\n2025-01-01,100\n2025-02-01,.\n2026-01-01,110\n2026-02-01,111\n')):
            x,r=macro_series('M2SL',date(2026,1,20));self.assertEqual(x['yoy'],10.0);self.assertEqual(len(r),2);self.assertFalse(x['stale'])
    def test_ai_rejects_stale_and_future(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/'x.json'; d={'version':'cycle-pro-v2','as_of':'2026-11-01','generated_at':'2026-11-01T00:00:00+00:00','offline':False}
            p.write_text(json.dumps(d));self.assertEqual(load_cycle_context('2026-12-01',p)['status'],'unavailable');self.assertEqual(load_cycle_context('2026-10-01',p)['status'],'unavailable')
    def test_ai_filters_individual_stale_series(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/'x.json'; d={'version':'cycle-pro-v2','as_of':'2026-12-01','generated_at':'2026-12-01T00:00:00+00:00','offline':False,'macro_us':{'M2SL':{'date':'2026-10-01','level':22000,'unit':'십억 달러','label':'M2','yoy':4.0,'stale':False},'WALCL':{'date':'2026-09-01','level':123,'unit':'백만 달러','label':'연준','stale':False}}}
            p.write_text(json.dumps(d));c=load_cycle_context('2026-12-01',p);self.assertEqual(c['status'],'available');self.assertEqual(list(c['macro_us']),['M2SL'])
    def test_offline_no_fabrication(self):
        d=build(True,date(2026,12,1));self.assertEqual(d['comparison_us'],[]);self.assertEqual(d['macro_us']['M2SL']['level_history'],[]);json.dumps(d,allow_nan=False)
