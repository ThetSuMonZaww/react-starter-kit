<?php

namespace App\Services\Asset;

use App\Models\AssetRegister;
use Carbon\Carbon;

class DepreciationService
{
    public function generateSchedule(AssetRegister $asset): array
    {
        $life = (int) $asset->useful_life;
        $cost = (float) $asset->total_cost;

        if ($life <= 0 || $cost <= 0) {
            return [];
        }

        $annual = $cost / $life;
        $accumulated = 0;
        $rows = [];

        for ($year = 1; $year <= $life; $year++) {
            $accumulated += $annual;

            $rows[] = [
                'year_no' => $year,
                'financial_year' => $this->financialYear(
                    $asset->acquisition_date,
                    $year
                ),
                'depreciation_amount' => round($annual, 2),
                'accumulated_depreciation' => round($accumulated, 2),
                'book_value' => round(max($cost - $accumulated, 0), 2),
                'depreciation_date' => Carbon::parse($asset->acquisition_date)->addYears($year),
            ];
        }

        return $rows;
    }

    private function financialYear(string $startDate, int $year): string
    {
        $date = Carbon::parse($startDate)->addYears($year);

        $from = $date->month >= 4 ? $date->year : $date->year - 1;
        $to = $from + 1;

        return "{$from}-{$to}";
    }
}
