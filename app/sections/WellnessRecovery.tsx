'use client'

import React, { useState } from 'react'
import { Heart, Save, CheckCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Separator } from '@/components/ui/separator'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

export interface WellnessData {
  hipFlexion: number
  ankleDorsiflexion: number
  thoracicExtension: number
  sleepQuality: string
  doms: string
  rpe: string
  calories: string
  proteinRatio: string
  carbRatio: string
  fatRatio: string
  hydration: string
  mealTiming: string
  pastInjuries: string
  currentNiggles: string
}

interface WellnessRecoveryProps {
  wellnessData: WellnessData
  setWellnessData: React.Dispatch<React.SetStateAction<WellnessData>>
  onSave: () => void
}

export default function WellnessRecovery({ wellnessData, setWellnessData, onSave }: WellnessRecoveryProps) {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    onSave()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const ratingOptions = Array.from({ length: 10 }, (_, i) => String(i + 1))

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold tracking-tight flex items-center gap-2">
          <Heart className="h-6 w-6 text-accent" />
          Wellness & Recovery
        </h2>
        <p className="text-muted-foreground text-sm mt-1">Track mobility, recovery, nutrition, and injury status</p>
      </div>

      {/* Mobility Ratings */}
      <Card className="bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Mobility Ratings</CardTitle>
          <CardDescription>Rate your mobility on a scale of 1-10</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Hip Flexion</Label>
              <span className="text-sm font-mono text-accent">{wellnessData.hipFlexion}/10</span>
            </div>
            <Slider
              value={[wellnessData.hipFlexion]}
              onValueChange={(val) => setWellnessData(prev => ({ ...prev, hipFlexion: val[0] }))}
              min={1}
              max={10}
              step={1}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Ankle Dorsiflexion</Label>
              <span className="text-sm font-mono text-accent">{wellnessData.ankleDorsiflexion}/10</span>
            </div>
            <Slider
              value={[wellnessData.ankleDorsiflexion]}
              onValueChange={(val) => setWellnessData(prev => ({ ...prev, ankleDorsiflexion: val[0] }))}
              min={1}
              max={10}
              step={1}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Thoracic Extension</Label>
              <span className="text-sm font-mono text-accent">{wellnessData.thoracicExtension}/10</span>
            </div>
            <Slider
              value={[wellnessData.thoracicExtension]}
              onValueChange={(val) => setWellnessData(prev => ({ ...prev, thoracicExtension: val[0] }))}
              min={1}
              max={10}
              step={1}
            />
          </div>
        </CardContent>
      </Card>

      {/* Recovery Metrics */}
      <Card className="bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Recovery Metrics</CardTitle>
          <CardDescription>Current recovery and fatigue indicators</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Sleep Quality (1-10)</Label>
              <Select
                value={wellnessData.sleepQuality}
                onValueChange={(val) => setWellnessData(prev => ({ ...prev, sleepQuality: val }))}
              >
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {ratingOptions.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>DOMS Level (1-10)</Label>
              <Select
                value={wellnessData.doms}
                onValueChange={(val) => setWellnessData(prev => ({ ...prev, doms: val }))}
              >
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {ratingOptions.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>RPE (1-10)</Label>
              <Select
                value={wellnessData.rpe}
                onValueChange={(val) => setWellnessData(prev => ({ ...prev, rpe: val }))}
              >
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {ratingOptions.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Nutrition */}
      <Card className="bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Nutrition</CardTitle>
          <CardDescription>Daily intake and macronutrient breakdown</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="calories">Daily Calories (kcal)</Label>
              <Input
                id="calories"
                type="number"
                placeholder="3200"
                value={wellnessData.calories}
                onChange={(e) => setWellnessData(prev => ({ ...prev, calories: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hydration">Hydration (L)</Label>
              <Input
                id="hydration"
                type="number"
                step="0.1"
                placeholder="3.5"
                value={wellnessData.hydration}
                onChange={(e) => setWellnessData(prev => ({ ...prev, hydration: e.target.value }))}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="protein">Protein Ratio (%)</Label>
              <Input
                id="protein"
                type="number"
                placeholder="30"
                value={wellnessData.proteinRatio}
                onChange={(e) => setWellnessData(prev => ({ ...prev, proteinRatio: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="carbs">Carb Ratio (%)</Label>
              <Input
                id="carbs"
                type="number"
                placeholder="40"
                value={wellnessData.carbRatio}
                onChange={(e) => setWellnessData(prev => ({ ...prev, carbRatio: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fat">Fat Ratio (%)</Label>
              <Input
                id="fat"
                type="number"
                placeholder="30"
                value={wellnessData.fatRatio}
                onChange={(e) => setWellnessData(prev => ({ ...prev, fatRatio: e.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="mealTiming">Meal Timing Notes</Label>
            <Input
              id="mealTiming"
              placeholder="e.g., 3 main meals + 2 snacks, pre-workout 90 min before"
              value={wellnessData.mealTiming}
              onChange={(e) => setWellnessData(prev => ({ ...prev, mealTiming: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Injury History */}
      <Card className="bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Injury History (Optional)</CardTitle>
          <CardDescription>Past injuries and current concerns that may affect training</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pastInjuries">Past Injuries</Label>
            <Textarea
              id="pastInjuries"
              placeholder="e.g., Left hamstring strain (2023), Right ankle sprain (2022)"
              value={wellnessData.pastInjuries}
              onChange={(e) => setWellnessData(prev => ({ ...prev, pastInjuries: e.target.value }))}
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="currentNiggles">Current Niggles</Label>
            <Textarea
              id="currentNiggles"
              placeholder="e.g., Mild tightness in right hip flexor after sprints"
              value={wellnessData.currentNiggles}
              onChange={(e) => setWellnessData(prev => ({ ...prev, currentNiggles: e.target.value }))}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center gap-3">
        <Button onClick={handleSave} className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Save className="h-4 w-4 mr-2" />
          Save Wellness Data
        </Button>
        {saved && (
          <span className="text-accent text-sm flex items-center gap-1">
            <CheckCircle className="h-4 w-4" /> Wellness data saved
          </span>
        )}
      </div>
    </div>
  )
}
