'use client'

import React, { useState } from 'react'
import { Timer, Save, CheckCircle, Plus, Minus, ChevronDown } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

export interface SprintEntry {
  distance: string
  time: string
}

export interface SprintDataType {
  strideFrequency: string
  sprints: SprintEntry[]
  reactionTime: string
  splits: { ten: string; twenty: string; thirty: string }
}

interface SprintDataProps {
  sprintData: SprintDataType
  setSprintData: React.Dispatch<React.SetStateAction<SprintDataType>>
  onSave: () => void
}

export default function SprintData({ sprintData, setSprintData, onSave }: SprintDataProps) {
  const [saved, setSaved] = useState(false)
  const [splitsOpen, setSplitsOpen] = useState(false)

  const handleSave = () => {
    onSave()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const addSprint = () => {
    setSprintData(prev => ({
      ...prev,
      sprints: [...prev.sprints, { distance: '', time: '' }]
    }))
  }

  const removeSprint = (index: number) => {
    setSprintData(prev => ({
      ...prev,
      sprints: prev.sprints.filter((_, i) => i !== index)
    }))
  }

  const updateSprint = (index: number, field: keyof SprintEntry, value: string) => {
    setSprintData(prev => ({
      ...prev,
      sprints: prev.sprints.map((s, i) => i === index ? { ...s, [field]: value } : s)
    }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold tracking-tight flex items-center gap-2">
          <Timer className="h-6 w-6 text-accent" />
          Sprint Data
        </h2>
        <p className="text-muted-foreground text-sm mt-1">Log your sprint times and biomechanics data</p>
      </div>

      <Card className="bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Stride & Sprint Metrics</CardTitle>
          <CardDescription>Record your sprint performance data for analysis</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="strideFreq">Stride Frequency (strides/sec)</Label>
            <Input
              id="strideFreq"
              type="number"
              step="0.1"
              placeholder="4.3"
              value={sprintData.strideFrequency}
              onChange={(e) => setSprintData(prev => ({ ...prev, strideFrequency: e.target.value }))}
            />
          </div>

          {/* Sprint Log Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Sprint Log</Label>
              <Button variant="outline" size="sm" onClick={addSprint} className="text-accent border-accent/30 hover:bg-accent/10">
                <Plus className="h-4 w-4 mr-1" /> Add Sprint
              </Button>
            </div>

            {Array.isArray(sprintData?.sprints) && sprintData.sprints.length > 0 ? (
              <div className="space-y-2">
                <div className="grid grid-cols-[1fr_1fr_auto] gap-2 text-xs text-muted-foreground font-medium px-1">
                  <span>Distance (m)</span>
                  <span>Time (s)</span>
                  <span className="w-9" />
                </div>
                {sprintData.sprints.map((sprint, i) => (
                  <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center">
                    <Input
                      type="number"
                      placeholder="100"
                      value={sprint.distance}
                      onChange={(e) => updateSprint(i, 'distance', e.target.value)}
                    />
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="10.50"
                      value={sprint.time}
                      onChange={(e) => updateSprint(i, 'time', e.target.value)}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeSprint(i)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground py-4 text-center border border-dashed border-border rounded-lg">
                No sprints logged. Click "Add Sprint" to begin.
              </p>
            )}
          </div>

          {/* Optional Splits Section */}
          <Collapsible open={splitsOpen} onOpenChange={setSplitsOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between text-muted-foreground hover:text-foreground">
                <span className="text-sm font-medium">Optional: Reaction Time & Splits</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${splitsOpen ? 'rotate-180' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reactionTime">Reaction Time (s)</Label>
                  <Input
                    id="reactionTime"
                    type="number"
                    step="0.01"
                    placeholder="0.15"
                    value={sprintData.reactionTime}
                    onChange={(e) => setSprintData(prev => ({ ...prev, reactionTime: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="split10">10m Split (s)</Label>
                  <Input
                    id="split10"
                    type="number"
                    step="0.01"
                    placeholder="1.82"
                    value={sprintData.splits.ten}
                    onChange={(e) => setSprintData(prev => ({ ...prev, splits: { ...prev.splits, ten: e.target.value } }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="split20">20m Split (s)</Label>
                  <Input
                    id="split20"
                    type="number"
                    step="0.01"
                    placeholder="3.10"
                    value={sprintData.splits.twenty}
                    onChange={(e) => setSprintData(prev => ({ ...prev, splits: { ...prev.splits, twenty: e.target.value } }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="split30">30m Split (s)</Label>
                  <Input
                    id="split30"
                    type="number"
                    step="0.01"
                    placeholder="4.20"
                    value={sprintData.splits.thirty}
                    onChange={(e) => setSprintData(prev => ({ ...prev, splits: { ...prev.splits, thirty: e.target.value } }))}
                  />
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <div className="flex items-center gap-3 pt-2">
            <Button onClick={handleSave} className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Save className="h-4 w-4 mr-2" />
              Save Sprint Data
            </Button>
            {saved && (
              <span className="text-accent text-sm flex items-center gap-1">
                <CheckCircle className="h-4 w-4" /> Sprint data saved
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
