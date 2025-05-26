'use client'

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { ChartContainer, ChartTooltipContent } from './chart'


type DataItem = {
  name: string
  value: number
}

const data: DataItem[] = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 500 },
]

const chartConfig = {
  value: {
    label: 'Pendapatan',
    color: 'var(--chart-1)',
  },
}

export default function MyChart() {

    return (
        <ChartContainer className="w-full h-[300px]" config={chartConfig}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip content={<ChartTooltipContent />} />
              <Bar dataKey="value" fill="var(--chart-1)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      )
    }

