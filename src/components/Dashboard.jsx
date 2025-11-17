import styled from 'styled-components'
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const DashboardContainer = styled.div`
  padding: 2rem;
  flex: 1;
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`

const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  gap: 1rem;
`

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.color || '#f0f9ff'};
  color: ${props => props.iconColor || '#0ea5e9'};
`

const StatContent = styled.div`
  flex: 1;
`

const StatValue = styled.div`
  font-size: 1.75rem;
  font-weight: bold;
  color: #1e293b;
  margin-bottom: 0.25rem;
`

const StatLabel = styled.div`
  color: #64748b;
  font-size: 0.875rem;
`

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`

const ChartCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`

const ChartTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
`

const Dashboard = () => {
  const stats = [
    { icon: DollarSign, label: 'Total Revenue', value: '$45,231', change: '+20.1%', color: '#f0f9ff', iconColor: '#0ea5e9' },
    { icon: Users, label: 'Active Users', value: '2,431', change: '+15.3%', color: '#f0fdf4', iconColor: '#22c55e' },
    { icon: TrendingUp, label: 'Growth Rate', value: '12.5%', change: '+2.4%', color: '#fef3c7', iconColor: '#f59e0b' },
    { icon: Activity, label: 'Engagement', value: '8,234', change: '+8.2%', color: '#fce7f3', iconColor: '#ec4899' },
  ]

  const lineData = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 },
    { name: 'Apr', value: 4500 },
    { name: 'May', value: 6000 },
    { name: 'Jun', value: 5500 },
  ]

  const barData = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 500 },
    { name: 'Thu', value: 450 },
    { name: 'Fri', value: 600 },
    { name: 'Sat', value: 550 },
    { name: 'Sun', value: 480 },
  ]

  return (
    <DashboardContainer>
      <StatsGrid>
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <StatCard key={index}>
              <StatIcon color={stat.color} iconColor={stat.iconColor}>
                <Icon size={28} />
              </StatIcon>
              <StatContent>
                <StatValue>{stat.value}</StatValue>
                <StatLabel>{stat.label}</StatLabel>
                <StatLabel className="text-green-600 text-sm mt-1">{stat.change} from last month</StatLabel>
              </StatContent>
            </StatCard>
          )
        })}
      </StatsGrid>

      <ChartsGrid>
        <ChartCard>
          <ChartTitle>Revenue Trend</ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard>
          <ChartTitle>Weekly Activity</ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </ChartsGrid>
    </DashboardContainer>
  )
}

export default Dashboard

