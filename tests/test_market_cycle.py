import unittest
from datetime import date,timedelta
from collectors.market_cycle import clean,metrics,classify,build
class CycleTests(unittest.TestCase):
    today=date(2026,12,1)
    def rows(self,vals):
        return [((self.today-timedelta(days=len(vals)-i)).isoformat(),v) for i,v in enumerate(vals)]
    def test_missing(self): self.assertEqual(classify(metrics([],self.today))[0],'unknown')
    def test_stale(self): self.assertEqual(classify(metrics(self.rows([100]*260)[:-10],self.today))[0],'unknown')
    def test_winter(self): self.assertEqual(classify(metrics(self.rows([100]*200+list(range(99,39,-1))),self.today))[0],'winter')
    def test_spring(self): self.assertEqual(classify(metrics(self.rows([100]*200+[60]*65+list(range(61,81))),self.today))[0],'spring')
    def test_summer(self): self.assertEqual(classify(metrics(self.rows([100]*200+[100+i*.2 for i in range(60)]),self.today))[0],'summer')
    def test_autumn(self): self.assertEqual(classify(metrics(self.rows([100+i*.2 for i in range(300)]),self.today))[0],'autumn')
    def test_no_future(self): self.assertEqual(clean([('2026-12-01',100),('2026-12-02',101),('2026-11-30',99)],self.today),[('2026-11-30',99)])
    def test_offline(self): self.assertTrue(build(True,self.today)['offline'])
if __name__=='__main__': unittest.main()
