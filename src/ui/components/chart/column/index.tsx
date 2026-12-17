'use client';

import dynamic from 'next/dynamic';

const Plugin = dynamic(() => import('react-apexcharts'), {
  ssr: false,
});

type Tooltip = {
  pointIndex: number;
  value: number;
  series: number[][];
  seriesNames: string[];
};

type Props = {
  categories: string[];
  series: Array<{
    name: string;
    data: number[];
  }>;
  renderTooltip: (parameters: Tooltip) => string;
};

export default function Chart({
  categories,
  series,
  renderTooltip,
}: Props) {
  return (
    <Plugin
      options={{
        chart: {
          animations: {
            enabled: false,
          },
          toolbar: {
            show: false,
          },
          dropShadow: {
            enabled: false,
          },
          zoom: {
            enabled: false,
          },
          height: '100%',
          width: '100%',
          stacked: true,
        },
        legend: {
          show: false,
        },
        dataLabels: {
          enabled: false,
        },
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: '70%',
            borderRadius: 3,
            borderRadiusApplication: 'end',
          },
        },
        colors: [
          'var(--foreground)',
          'color-mix(in srgb, var(--foreground) 60%, transparent)',
          'color-mix(in srgb, var(--foreground) 30%, transparent)',
        ],
        stroke: {
          show: true,
          width: 0.5,
          colors: ['var(--background)'],
        },
        grid: {
          show: false,
          padding: {
            top: 0,
            bottom: -32,
            right: -6,
            left: 0,
          },
        },
        xaxis: {
          type: 'category',
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
          labels: {
            show: true,
            offsetY: -4,
            style: {
              colors: 'transparent',
              fontSize: '1rem',
              fontFamily: 'inherit',
            },
            formatter: (value: string) => value.split('')[0],
          },
          categories,
          crosshairs: {
            show: false,
          },
        },
        yaxis: {
          show: false,
        },
        tooltip: {
          arrow: false,
          intersect: false,
          marker: {
            show: false,
          },
          shared: true,
          custom: function({ series, dataPointIndex, w }) {
            const value = series[0][dataPointIndex];

            return renderTooltip({
              pointIndex: dataPointIndex,
              value,
              series,
              seriesNames: w.globals.seriesNames,
            });
          },
        },
      }}
      series={series}
      type="bar"
      height="100%"
    />
  );
};
