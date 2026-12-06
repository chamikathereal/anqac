import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TrendingUpIcon, TrendingDownIcon } from "lucide-react"

type Kpi = {
  label: string
  value: string
  trend?: { direction: "up" | "down"; text: string }
  headline: string
  detail: string
}

// Sample figures for the Main ERP Dashboard KPIs (spec 02). Replace with
// the dashboard API response once it exists.
const kpis: Kpi[] = [
  {
    label: "Active Institutes",
    value: "24",
    trend: { direction: "up", text: "+2" },
    headline: "27 registered in total",
    detail: "3 institutes currently inactive",
  },
  {
    label: "Pending Registration Requests",
    value: "5",
    headline: "Awaiting admin review",
    detail: "Oldest request submitted 6 days ago",
  },
  {
    label: "Total Students",
    value: "3,482",
    trend: { direction: "up", text: "+8.4%" },
    headline: "Across all institutes",
    detail: "Including dropped students",
  },
  {
    label: "Unpaid / Partially Paid Invoices",
    value: "37",
    trend: { direction: "down", text: "-12%" },
    headline: "$18,450.00 pending",
    detail: "Unpaid and partially paid combined",
  },
  {
    label: "Payments Recorded",
    value: "1,268",
    trend: { direction: "up", text: "+64" },
    headline: "64 recorded this month",
    detail: "Bank transfers entered by admins",
  },
]

export function SectionCards() {
  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-6 dark:*:data-[slot=card]:bg-card">
      {kpis.map((kpi, index) => {
        const TrendIcon =
          kpi.trend?.direction === "down" ? TrendingDownIcon : TrendingUpIcon
        return (
          <Card
            key={kpi.label}
            // Three cards on the first row, two wider ones on the second.
            className={
              index < 3
                ? "@container/card @5xl/main:col-span-2"
                : "@container/card @5xl/main:col-span-3"
            }
          >
            <CardHeader>
              <CardDescription>{kpi.label}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {kpi.value}
              </CardTitle>
              {kpi.trend && (
                <CardAction>
                  <Badge variant="outline">
                    <TrendIcon />
                    {kpi.trend.text}
                  </Badge>
                </CardAction>
              )}
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {kpi.headline}
              </div>
              <div className="text-muted-foreground">{kpi.detail}</div>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}
