'use client'

import React, { useState } from 'react'
import { Dumbbell, Save, CheckCircle, ChevronDown } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

export interface StrengthData {
  deadlift1RM: string
  squat1RM: string
  powerClean: string
  broadJump: string
  hamstringTest: string
}

interface StrengthProfileProps {
  strengthData: StrengthData
  setStrengthData: React.Dispatch<React.SetStateAction<StrengthData>>
  onSave: () => void
}

export default function StrengthProfile({ strengthData, setStrengthData, onSave }: StrengthProfileProps) {
  const [saved, setSaved] = useState(false)
  const [advancedOpen, setAdvancedOpen] = useState(false)

  const handleSave = () => {
    onSave()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const updateField = (field: keyof StrengthData, value: string) => {
    setStrengthData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold tracking-tight flex items-center gap-2">
          <Dumbbell className="h-6 w-6 text-accent" />
          Strength Profile
        </h2>
        <p className="text-muted-foreground text-sm mt-1">Record your strength benchmarks for sprint-specific analysis</p>
      </div>

      <Card className="bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Primary Lifts</CardTitle>
          <CardDescription>Your max effort lifts for calculating strength-to-weight ratios</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="deadlift">1RM Deadlift (kg) *</Label>
              <Input
                id="deadlift"
                type="number"
                placeholder="175"
                value={strengthData.deadlift1RM}
                onChange={(e) => updateField('deadlift1RM', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="squat">1RM Back Squat (kg) *</Label>
              <Input
                id="squat"
                type="number"
                placeholder="150"
                value={strengthData.squat1RM}
                onChange={(e) => updateField('squat1RM', e.target.value)}
                required
              />
            </div>
          </div>

          {/* Additional Tests (optional) */}
          <Collapsible open={advancedOpen} onOpenChange={setAdvancedOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between text-muted-foreground hover:text-foreground">
                <span className="text-sm font-medium">Additional Tests (Optional)</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${advancedOpen ? 'rotate-180' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="powerClean">Power Clean (kg)</Label>
                  <Input
                    id="powerClean"
                    type="number"
                    placeholder="100"
                    value={strengthData.powerClean}
                    onChange={(e) => updateField('powerClean', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="broadJump">Broad Jump (m)</Label>
                  <Input
                    id="broadJump"
                    type="number"
                    step="0.01"
                    placeholder="2.80"
                    value={strengthData.broadJump}
                    onChange={(e) => updateField('broadJump', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hamstring">Hamstring Test (reps)</Label>
                  <Input
                    id="hamstring"
                    type="number"
                    placeholder="12"
                    value={strengthData.hamstringTest}
                    onChange={(e) => updateField('hamstringTest', e.target.value)}
                  />
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>

          <div className="flex items-center gap-3 pt-2">
            <Button onClick={handleSave} className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Save className="h-4 w-4 mr-2" />
              Save Strength Profile
            </Button>
            {saved && (
              <span className="text-accent text-sm flex items-center gap-1">
                <CheckCircle className="h-4 w-4" /> Strength profile saved
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
