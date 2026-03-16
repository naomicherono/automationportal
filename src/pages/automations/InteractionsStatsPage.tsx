import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calendar, Clock, TrendingUp, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

export default function InteractionsStatsPage() {
  const [filterType, setFilterType] = useState('last-hour');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  // Mock data - replace with real API calls
  const lastHourCount = 1247;
  
  const interactionData = [
    { type: 'Inbound Call', subtype: 'Customer Support', count: 342 },
    { type: 'Outbound Call', subtype: 'Follow-up', count: 189 },
    { type: 'Email', subtype: 'Account Query', count: 456 },
    { type: 'Chat', subtype: 'Technical Support', count: 260 },
  ];

  // Graph data - mock time series
  const graphData = [
    { time: 'Jan', interactions: 4200 },
    { time: 'Feb', interactions: 5100 },
    { time: 'Mar', interactions: 4800 },
    { time: 'Apr', interactions: 6300 },
    { time: 'May', interactions: 5900 },
    { time: 'Jun', interactions: 7200 },
    { time: 'Jul', interactions: 6800 },
    { time: 'Aug', interactions: 7500 },
    { time: 'Sep', interactions: 8100 },
    { time: 'Oct', interactions: 7800 },
    { time: 'Nov', interactions: 8900 },
    { time: 'Dec', interactions: 9200 },
  ];

  const handleApplyFilter = () => {
    // Apply filter logic here
    console.log('Applying filter:', { filterType, startDate, endDate, startTime, endTime });
  };

  const handleClearFilter = () => {
    setFilterType('last-hour');
    setStartDate('');
    setEndDate('');
    setStartTime('');
    setEndTime('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Interactions Statistics</h1>
        <p className="text-muted-foreground mt-2">
          Real-time interaction analytics and trends
        </p>
      </div>

      {/* Last Hour Count - Green Border Card */}
      <Card className="border-2 border-safaricom shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-full bg-safaricom/10">
                <Activity className="h-8 w-8 text-safaricom" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Interactions in Last Hour
                </p>
                <h2 className="text-4xl font-bold text-safaricom mt-1">
                  {lastHourCount.toLocaleString()}
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-safaricom">
              <TrendingUp className="h-5 w-5" />
              <span className="font-semibold">+12.5%</span>
              <span className="text-muted-foreground">vs last hour</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters Section */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Interactions</CardTitle>
          <CardDescription>
            Select time range or custom filters to view interaction data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Quick Filter Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Filter Type</Label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-hour">Last 1 Hour</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="yesterday">Yesterday</SelectItem>
                  <SelectItem value="last-7-days">Last 7 Days</SelectItem>
                  <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                  <SelectItem value="this-month">This Month</SelectItem>
                  <SelectItem value="custom-date">Custom Date Range</SelectItem>
                  <SelectItem value="custom-time">Custom Time Range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date Range Filters - Show when custom-date selected */}
            {filterType === 'custom-date' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="startDate">
                    <Calendar className="h-4 w-4 inline mr-2" />
                    Start Date
                  </Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">
                    <Calendar className="h-4 w-4 inline mr-2" />
                    End Date
                  </Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
              </>
            )}

            {/* Time Range Filters - Show when custom-time selected */}
            {filterType === 'custom-time' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="startDate">
                    <Calendar className="h-4 w-4 inline mr-2" />
                    Date
                  </Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startTime">
                    <Clock className="h-4 w-4 inline mr-2" />
                    Start Time
                  </Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    placeholder="e.g., 10:00"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">
                    <Clock className="h-4 w-4 inline mr-2" />
                    End Time
                  </Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    placeholder="e.g., 11:00"
                  />
                </div>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button onClick={handleApplyFilter} className="bg-safaricom hover:bg-safaricom/90">
              Apply Filter
            </Button>
            <Button variant="outline" onClick={handleClearFilter}>
              Clear Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Graph and Table Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table - Left Side */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Interaction Breakdown</CardTitle>
            <CardDescription>Top interaction types and counts</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Subtype</TableHead>
                  <TableHead className="text-right">Count</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {interactionData.map((item, idx) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">{item.type}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {item.subtype}
                    </TableCell>
                    <TableCell className="text-right font-semibold text-safaricom">
                      {item.count.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Graph - Right Side */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Interaction Trends</CardTitle>
            <CardDescription>
              {filterType === 'last-hour' && 'Hourly trend'}
              {filterType === 'today' && 'Today\'s trend'}
              {filterType.includes('month') && 'Monthly trend'}
              {filterType.includes('custom') && 'Custom range trend'}
              {!filterType.includes('hour') && !filterType.includes('today') && !filterType.includes('month') && !filterType.includes('custom') && 'Historical trend'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={graphData}>
                  <defs>
                    <linearGradient id="colorInteractions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(142, 71%, 45%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="interactions"
                    stroke="hsl(142, 71%, 45%)"
                    strokeWidth={2}
                    fill="url(#colorInteractions)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
