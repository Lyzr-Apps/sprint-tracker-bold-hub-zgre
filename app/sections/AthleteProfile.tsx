'use client'

import React, { useState } from 'react'
import { User, Save, CheckCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export interface AthleteData {
  age: string
  trainingLevel: string
  height: string
  weight: string
  torsoLength: string
  legLength: string
}

interface AthleteProfileProps {
  athleteData: AthleteData
  setAthleteData: React.Dispatch<React.SetStateAction<AthleteData>>
  onSave: () => void
}

export default function AthleteProfile({ athleteData, setAthleteData, onSave }: AthleteProfileProps) {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    onSave()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const updateField = (field: keyof AthleteData, value: string) => {
    setAthleteData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold tracking-tight flex items-center gap-2">
          <User className="h-6 w-6 text-accent" />
          Athlete Profile
        </h2>
        <p className="text-muted-foreground text-sm mt-1">Enter your personal attributes and body measurements</p>
      </div>

      <Card className="bg-card shadow-md">
        <CardHeader>
          <CardTitle className="text-lg">Personal Information</CardTitle>
          <CardDescription>These measurements help calibrate your training plan</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="age">Age (years)</Label>
              <Input
                id="age"
                type="number"
                placeholder="25"
                value={athleteData.age}
                onChange={(e) => updateField('age', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="trainingLevel">Training Level</Label>
              <Select
                value={athleteData.trainingLevel}
                onValueChange={(value) => updateField('trainingLevel', value)}
              >
                <SelectTrigger id="trainingLevel">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                placeholder="183"
                value={athleteData.height}
                onChange={(e) => updateField('height', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                placeholder="75"
                value={athleteData.weight}
                onChange={(e) => updateField('weight', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="torsoLength">Torso Length (cm)</Label>
              <Input
                id="torsoLength"
                type="number"
                placeholder="65"
                value={athleteData.torsoLength}
                onChange={(e) => updateField('torsoLength', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="legLength">Leg Length (cm)</Label>
              <Input
                id="legLength"
                type="number"
                placeholder="95"
                value={athleteData.legLength}
                onChange={(e) => updateField('legLength', e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button onClick={handleSave} className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Save className="h-4 w-4 mr-2" />
              Save Profile
            </Button>
            {saved && (
              <span className="text-accent text-sm flex items-center gap-1">
                <CheckCircle className="h-4 w-4" /> Profile saved
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
