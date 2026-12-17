'use client';

import dynamic from 'next/dynamic';

const Plugin = dynamic(() => import('react-apexcharts'), {
  ssr: false,
});

type Marker = {
  seriesIndex: number;
  dataPointIndex: number;
  size: number;
  fillColor: string;
  strokeColor: string;
};

type Props = {
  categories: string[];
  markers?: Marker[];
  series: Array<{
    name: string;
    data: number[];
  }>;
  renderTooltip: (index: number, value: number) => string;
};

export default function Line({
  categories,
  markers = [],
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
        },
        legend: {
          show: false,
        },
        dataLabels: {
          enabled: false,
        },
        stroke: {
          curve: 'smooth',
          colors: ['var(--foreground)'],
          width: 3,
        },
        grid: {
          show: false,
          padding: {
            top: -14,
            bottom: -24,
            right: -24,
            left: -24,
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
          categories,
          tickPlacement: 'between',
          crosshairs: {
            stroke: {
              dashArray: 2,
            },
          },
          labels: {
            formatter: function () {
              return '';
            },
          },
        },
        markers: {
          size: 0,
          discrete: markers,
          strokeWidth: 3,
          hover: {
            size: 4,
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
          custom: function({ series, dataPointIndex }) {
            const value = series[0][dataPointIndex];

            return renderTooltip(dataPointIndex, value);
          },
        },
      }}
      series={series}
      type="line"
      height="100%"
    />
  );
};
