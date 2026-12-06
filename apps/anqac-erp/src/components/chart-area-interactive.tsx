
import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

export const description = "New students and payments recorded per day"

const chartData = [
  { date: "2026-09-01", students: 9, payments: 5 },
  { date: "2026-09-02", students: 4, payments: 6 },
  { date: "2026-09-03", students: 7, payments: 4 },
  { date: "2026-09-04", students: 10, payments: 9 },
  { date: "2026-09-05", students: 15, payments: 10 },
  { date: "2026-09-06", students: 12, payments: 11 },
  { date: "2026-09-07", students: 10, payments: 6 },
  { date: "2026-09-08", students: 16, payments: 11 },
  { date: "2026-09-09", students: 2, payments: 4 },
  { date: "2026-09-10", students: 10, payments: 6 },
  { date: "2026-09-11", students: 13, payments: 12 },
  { date: "2026-09-12", students: 12, payments: 7 },
  { date: "2026-09-13", students: 14, payments: 13 },
  { date: "2026-09-14", students: 5, payments: 7 },
  { date: "2026-09-15", students: 5, payments: 6 },
  { date: "2026-09-16", students: 6, payments: 6 },
  { date: "2026-09-17", students: 18, payments: 12 },
  { date: "2026-09-18", students: 15, payments: 14 },
  { date: "2026-09-19", students: 10, payments: 6 },
  { date: "2026-09-20", students: 4, payments: 5 },
  { date: "2026-09-21", students: 5, payments: 7 },
  { date: "2026-09-22", students: 9, payments: 6 },
  { date: "2026-09-23", students: 6, payments: 8 },
  { date: "2026-09-24", students: 15, payments: 10 },
  { date: "2026-09-25", students: 9, payments: 8 },
  { date: "2026-09-26", students: 3, payments: 4 },
  { date: "2026-09-27", students: 15, payments: 14 },
  { date: "2026-09-28", students: 5, payments: 6 },
  { date: "2026-09-29", students: 13, payments: 8 },
  { date: "2026-09-30", students: 18, payments: 13 },
  { date: "2026-10-01", students: 7, payments: 7 },
  { date: "2026-10-02", students: 12, payments: 10 },
  { date: "2026-10-03", students: 10, payments: 6 },
  { date: "2026-10-04", students: 15, payments: 14 },
  { date: "2026-10-05", students: 19, payments: 13 },
  { date: "2026-10-06", students: 20, payments: 17 },
  { date: "2026-10-07", students: 16, payments: 10 },
  { date: "2026-10-08", students: 6, payments: 7 },
  { date: "2026-10-09", students: 9, payments: 6 },
  { date: "2026-10-10", students: 12, payments: 11 },
  { date: "2026-10-11", students: 13, payments: 9 },
  { date: "2026-10-12", students: 8, payments: 8 },
  { date: "2026-10-13", students: 8, payments: 5 },
  { date: "2026-10-14", students: 18, payments: 16 },
  { date: "2026-10-15", students: 19, payments: 13 },
  { date: "2026-10-16", students: 14, payments: 13 },
  { date: "2026-10-17", students: 20, payments: 14 },
  { date: "2026-10-18", students: 13, payments: 12 },
  { date: "2026-10-19", students: 9, payments: 6 },
  { date: "2026-10-20", students: 7, payments: 8 },
  { date: "2026-10-21", students: 3, payments: 5 },
  { date: "2026-10-22", students: 3, payments: 4 },
  { date: "2026-10-23", students: 10, payments: 10 },
  { date: "2026-10-24", students: 12, payments: 7 },
  { date: "2026-10-25", students: 8, payments: 8 },
  { date: "2026-10-26", students: 9, payments: 6 },
  { date: "2026-10-27", students: 17, payments: 15 },
  { date: "2026-10-28", students: 9, payments: 6 },
  { date: "2026-10-29", students: 3, payments: 4 },
  { date: "2026-10-30", students: 14, payments: 9 },
  { date: "2026-10-31", students: 7, payments: 8 },
  { date: "2026-11-01", students: 7, payments: 7 },
  { date: "2026-11-02", students: 19, payments: 14 },
  { date: "2026-11-03", students: 4, payments: 5 },
  { date: "2026-11-04", students: 18, payments: 13 },
  { date: "2026-11-05", students: 4, payments: 5 },
  { date: "2026-11-06", students: 12, payments: 8 },
  { date: "2026-11-07", students: 13, payments: 12 },
  { date: "2026-11-08", students: 15, payments: 11 },
  { date: "2026-11-09", students: 18, payments: 16 },
  { date: "2026-11-10", students: 6, payments: 7 },
  { date: "2026-11-11", students: 4, payments: 5 },
  { date: "2026-11-12", students: 20, payments: 14 },
  { date: "2026-11-13", students: 3, payments: 4 },
  { date: "2026-11-14", students: 17, payments: 13 },
  { date: "2026-11-15", students: 12, payments: 12 },
  { date: "2026-11-16", students: 15, payments: 10 },
  { date: "2026-11-17", students: 19, payments: 17 },
  { date: "2026-11-18", students: 4, payments: 6 },
  { date: "2026-11-19", students: 14, payments: 10 },
  { date: "2026-11-20", students: 16, payments: 15 },
  { date: "2026-11-21", students: 7, payments: 7 },
  { date: "2026-11-22", students: 13, payments: 9 },
  { date: "2026-11-23", students: 19, payments: 18 },
  { date: "2026-11-24", students: 5, payments: 6 },
  { date: "2026-11-25", students: 6, payments: 6 },
  { date: "2026-11-26", students: 17, payments: 13 },
  { date: "2026-11-27", students: 18, payments: 16 },
  { date: "2026-11-28", students: 6, payments: 7 },
  { date: "2026-11-29", students: 4, payments: 5 },
  { date: "2026-11-30", students: 18, payments: 13 },
]

const chartConfig = {
  students: {
    label: "New Students",
    color: "var(--primary)",
  },
  payments: {
    label: "Payments Recorded",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const isMobile = useIsMobile()
  const [timeRange, setTimeRange] = React.useState(isMobile ? "7d" : "90d")
  const [wasMobile, setWasMobile] = React.useState(isMobile)

  // Switch to the 7-day view when the viewport becomes mobile.
  if (isMobile !== wasMobile) {
    setWasMobile(isMobile)
    if (isMobile) setTimeRange("7d")
  }

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2026-11-30")
    let daysToSubtract = 90
    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Students &amp; Payments</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            New students and payments recorded, last 3 months
          </span>
          <span className="@[540px]/card:hidden">Last 3 months</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            multiple={false}
            value={timeRange ? [timeRange] : []}
            onValueChange={(value) => {
              setTimeRange(value[0] ?? "90d")
            }}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">Last 3 months</ToggleGroupItem>
            <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
            <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
          </ToggleGroup>
          <Select
            value={timeRange}
            items={[
              { label: "Last 3 months", value: "90d" },
              { label: "Last 30 days", value: "30d" },
              { label: "Last 7 days", value: "7d" },
            ]}
            onValueChange={(value) => {
              if (value !== null) {
                setTimeRange(value)
              }
            }}
          >
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                Last 3 months
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                Last 30 days
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                Last 7 days
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillStudents" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-students)"
                  stopOpacity={1.0}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-students)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillPayments" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-payments)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-payments)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="payments"
              type="natural"
              fill="url(#fillPayments)"
              stroke="var(--color-payments)"
            />
            <Area
              dataKey="students"
              type="natural"
              fill="url(#fillStudents)"
              stroke="var(--color-students)"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
