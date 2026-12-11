'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calculator, ChartColumn } from 'lucide-react';
import Link from 'next/link';

// Abramowitz & Stegun 7.1.26 error-function approximation.
function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1 / (1 + p * ax);
  const y = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return sign * y;
}

function normalCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export default function ZScoreCalculator() {
  const [rawScore, setRawScore] = useState('');
  const [mean, setMean] = useState('');
  const [stdDev, setStdDev] = useState('');
  const [result, setResult] = useState<null | {
    z: number;
    below: number;
    above: number;
    twoTailed: number;
  }>(null);
  const [error, setError] = useState('');

  const calculate = () => {
    const x = parseFloat(rawScore);
    const mu = parseFloat(mean);
    const sigma = parseFloat(stdDev);

    if ([x, mu, sigma].some((v) => Number.isNaN(v))) {
      setError('Enter numbers for the raw score, mean and standard deviation.');
      setResult(null);
      return;
    }
    if (sigma === 0) {
      setError('Standard deviation cannot be zero.');
      setResult(null);
      return;
    }

    const z = (x - mu) / sigma;
    const below = normalCdf(z);
    setError('');
    setResult({
      z,
      below: below * 100,
      above: (1 - below) * 100,
      twoTailed: Math.min(1, 2 * Math.min(below, 1 - below)) * 100,
    });
  };

  const reset = () => {
    setRawScore('');
    setMean('');
    setStdDev('');
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Tools
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Z-Score Calculator</h1>
              <div className="flex items-center space-x-2 mt-1">
                <Badge className="bg-red-100 text-red-800">statistics</Badge>
                <span className="text-sm text-slate-500">No signup required</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Calculate a z-score
            </CardTitle>
            <CardDescription>
              z = (x - mean) / standard deviation. Percentiles assume a normal distribution.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label htmlFor="raw">Raw score (x)</Label>
                <Input
                  id="raw"
                  inputMode="decimal"
                  placeholder="85"
                  value={rawScore}
                  onChange={(e) => setRawScore(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="mean">Mean (μ)</Label>
                <Input
                  id="mean"
                  inputMode="decimal"
                  placeholder="70"
                  value={mean}
                  onChange={(e) => setMean(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="sd">Std. deviation (σ)</Label>
                <Input
                  id="sd"
                  inputMode="decimal"
                  placeholder="10"
                  value={stdDev}
                  onChange={(e) => setStdDev(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={calculate} className="flex-1">
                Calculate
              </Button>
              <Button onClick={reset} variant="outline">
                Reset
              </Button>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm p-3">
                {error}
              </div>
            )}

            {result && (
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-3">
                <div className="flex items-center gap-2 text-slate-700">
                  <ChartColumn className="h-5 w-5" />
                  <span className="font-semibold">Result</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="bg-white rounded border border-slate-200 p-3">
                    <div className="text-xs text-slate-500">z-score</div>
                    <div id="z-value" className="text-2xl font-bold text-slate-900">
                      {result.z.toFixed(4)}
                    </div>
                  </div>
                  <div className="bg-white rounded border border-slate-200 p-3">
                    <div className="text-xs text-slate-500">Percentile (below this score)</div>
                    <div id="z-percentile" className="text-2xl font-bold text-slate-900">
                      {result.below.toFixed(2)}%
                    </div>
                  </div>
                  <div className="bg-white rounded border border-slate-200 p-3">
                    <div className="text-xs text-slate-500">Above this score</div>
                    <div className="text-2xl font-bold text-slate-900">{result.above.toFixed(2)}%</div>
                  </div>
                  <div className="bg-white rounded border border-slate-200 p-3">
                    <div className="text-xs text-slate-500">Two-tailed p-value</div>
                    <div className="text-2xl font-bold text-slate-900">
                      {result.twoTailed.toFixed(2)}%
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
