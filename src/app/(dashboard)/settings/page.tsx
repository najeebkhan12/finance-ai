'use client'

import { useState } from 'react'
import { Save, User, Bell, Shield, CreditCard, Palette, Globe } from 'lucide-react'
import { Button, Input, Card, Tabs, TabsList, TabsTrigger, TabsContent, Switch } from '@/components/ui'
import { useAuthStore, useUIStore } from '@/lib/stores'
import { subscriptionPlans } from '@/config'

export default function SettingsPage() {
  const { user } = useAuthStore()
  const { theme, setTheme } = useUIStore()
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">
            <User className="h-4 w-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette className="h-4 w-4 mr-2" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="subscription">
            <CreditCard className="h-4 w-4 mr-2" />
            Subscription
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="h-4 w-4 mr-2" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <Input
                  placeholder="Your name"
                  defaultValue={user?.full_name || ''}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  defaultValue={user?.email || ''}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Bio</label>
              <Input
                placeholder="A short bio about yourself"
                className="mt-1"
              />
            </div>

            <div className="pt-4">
              <Button onClick={handleSave} disabled={isSaving}>
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="mt-6">
          <Card className="p-6 space-y-4">
            <div>
              <label className="text-sm font-medium">Theme</label>
              <div className="flex gap-2 mt-2">
                {(['light', 'dark', 'system'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                      theme === t
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Compact Mode</p>
                <p className="text-sm text-zinc-500">Reduce spacing in the interface</p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Show Animations</p>
                <p className="text-sm text-zinc-500">Enable smooth transitions</p>
              </div>
              <Switch defaultChecked />
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-zinc-500">Receive updates via email</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Price Alerts</p>
                <p className="text-sm text-zinc-500">Get notified on significant price movements</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Community Mentions</p>
                <p className="text-sm text-zinc-500">Notify when mentioned in community</p>
              </div>
              <Switch defaultChecked />
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="subscription" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.values(subscriptionPlans).map((plan) => (
              <Card
                key={plan.id}
                className={`p-6 ${
                  user?.subscription_tier === plan.id
                    ? 'ring-2 ring-blue-500'
                    : ''
                }`}
              >
                <h3 className="font-semibold text-lg">{plan.name}</h3>
                <p className="text-3xl font-bold mt-2">
                  ${plan.price}
                  <span className="text-sm font-normal text-zinc-500">/mo</span>
                </p>

                <ul className="mt-4 space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                      <span className="text-green-500">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full mt-6"
                  variant={user?.subscription_tier === plan.id ? 'outline' : 'default'}
                  disabled={user?.subscription_tier === plan.id}
                >
                  {user?.subscription_tier === plan.id ? 'Current Plan' : 'Upgrade'}
                </Button>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <Card className="p-6 space-y-4">
            <div>
              <label className="text-sm font-medium">Current Password</label>
              <Input type="password" className="mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">New Password</label>
              <Input type="password" className="mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Confirm New Password</label>
              <Input type="password" className="mt-1" />
            </div>
            <Button className="mt-4">Change Password</Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
