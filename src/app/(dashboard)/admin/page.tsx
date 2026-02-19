'use client'

import { useState } from 'react'
import { LayoutDashboard, Users, FileText, Settings, BarChart3, MessageSquare, AlertCircle } from 'lucide-react'
import { Card, Button, Input, Tabs, TabsList, TabsTrigger, TabsContent, Avatar, AvatarFallback } from '@/components/ui'

const mockStats = {
  totalUsers: 1234,
  activeUsers: 567,
  totalMessages: 45678,
  proSubscribers: 89,
  enterpriseSubscribers: 12,
  revenue: 89 * 19 + 12 * 99,
}

const mockUsers = [
  { id: '1', email: 'john@example.com', name: 'John Doe', tier: 'pro', created_at: '2026-01-15' },
  { id: '2', email: 'jane@example.com', name: 'Jane Smith', tier: 'free', created_at: '2026-02-01' },
  { id: '3', email: 'mike@example.com', name: 'Mike Johnson', tier: 'enterprise', created_at: '2026-01-20' },
]

const mockDocuments = [
  { id: '1', filename: 'Q4_Earnings_Report.pdf', uploaded_by: 'admin', created_at: '2026-02-10', status: 'completed' },
  { id: '2', filename: 'Market_Analysis_2026.docx', uploaded_by: 'admin', created_at: '2026-02-12', status: 'completed' },
  { id: '3', filename: 'Investment_Strategies.pdf', uploaded_by: 'admin', created_at: '2026-02-15', status: 'pending' },
]

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="dashboard">
            <LayoutDashboard className="h-4 w-4 mr-2" />
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="h-4 w-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger value="documents">
            <FileText className="h-4 w-4 mr-2" />
            Documents
          </TabsTrigger>
          <TabsTrigger value="prompts">
            <MessageSquare className="h-4 w-4 mr-2" />
            Prompts
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Total Users</p>
                  <p className="text-2xl font-bold">{mockStats.totalUsers}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Active Users</p>
                  <p className="text-2xl font-bold">{mockStats.activeUsers}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <MessageSquare className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Total Messages</p>
                  <p className="text-2xl font-bold">{mockStats.totalMessages.toLocaleString()}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Monthly Revenue</p>
                  <p className="text-2xl font-bold">${mockStats.revenue.toLocaleString()}</p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Subscription Overview</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
                <p className="text-3xl font-bold">
                  {mockStats.totalUsers - mockStats.proSubscribers - mockStats.enterpriseSubscribers}
                </p>
                <p className="text-sm text-zinc-500 mt-1">Free Users</p>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-3xl font-bold text-blue-600">{mockStats.proSubscribers}</p>
                <p className="text-sm text-zinc-500 mt-1">Pro Subscribers</p>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="text-3xl font-bold text-purple-600">{mockStats.enterpriseSubscribers}</p>
                <p className="text-sm text-zinc-500 mt-1">Enterprise</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">User Management</h2>
              <Input placeholder="Search users..." className="w-64" />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <th className="text-left py-3 px-4">User</th>
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-left py-3 px-4">Plan</th>
                    <th className="text-left py-3 px-4">Joined</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map((user) => (
                    <tr key={user.id} className="border-b border-zinc-100 dark:border-zinc-800">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                          {user.name}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-zinc-500">{user.email}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.tier === 'enterprise'
                              ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                              : user.tier === 'pro'
                              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                              : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400'
                          }`}
                        >
                          {user.tier}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-zinc-500">{user.created_at}</td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="mt-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Knowledge Base Documents</h2>
              <Button>Upload Document</Button>
            </div>

            <div className="space-y-2">
              {mockDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-zinc-400" />
                    <div>
                      <p className="font-medium">{doc.filename}</p>
                      <p className="text-sm text-zinc-500">
                        Uploaded {doc.created_at} by {doc.uploaded_by}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        doc.status === 'completed'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                      }`}
                    >
                      {doc.status}
                    </span>
                    <Button variant="ghost" size="sm">
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="prompts" className="mt-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Prompt Templates</h2>
              <Button>Add Template</Button>
            </div>

            <div className="space-y-4">
              {[
                { name: 'Earnings Summary', category: 'analysis', uses: 1234 },
                { name: 'Stock Analysis', category: 'analysis', uses: 567 },
                { name: 'Buy/Sell Recommendation', category: 'decision', uses: 890 },
              ].map((prompt, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">{prompt.name}</p>
                    <p className="text-sm text-zinc-500">{prompt.category}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-zinc-500">{prompt.uses} uses</span>
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          <Card className="p-6 space-y-6">
            <h2 className="text-lg font-semibold">Admin Settings</h2>

            <div>
              <label className="text-sm font-medium">Default AI Model</label>
              <Input className="mt-1" defaultValue="qwen3-vl" />
            </div>

            <div>
              <label className="text-sm font-medium">Rate Limit (messages/day)</label>
              <Input className="mt-1" defaultValue="10" type="number" />
            </div>

            <div>
              <label className="text-sm font-medium">Maintenance Mode Message</label>
              <Input className="mt-1" placeholder="System is under maintenance..." />
            </div>

            <Button>Save Settings</Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
