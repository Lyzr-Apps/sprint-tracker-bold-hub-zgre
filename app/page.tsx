'use client'

import React, { useState } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Zap, Activity } from 'lucide-react'
import Sidebar from './sections/Sidebar'
import type { SectionKey } from './sections/Sidebar'
import Dashboard from './sections/Dashboard'
import AthleteProfile from './sections/AthleteProfile'
import type { AthleteData } from './sections/AthleteProfile'
import SprintData from './sections/SprintData'
import type { SprintDataType } from './sections/SprintData'
import StrengthProfile from './sections/StrengthProfile'
import type { StrengthData } from './sections/StrengthProfile'
import WellnessRecovery from './sections/WellnessRecovery'
import type { WellnessData } from './sections/WellnessRecovery'

const AGENT_ID = '69a298213ce1cadc5d8c9935'

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

const SAMPLE_ATHLETE: AthleteData = {
  age: '25', trainingLevel: 'Intermediate', height: '183', weight: '75', torsoLength: '65', legLength: '95'
}
const SAMPLE_SPRINT: SprintDataType = {
  strideFrequency: '4.3',
  sprints: [{ distance: '100', time: '10.50' }, { distance: '60', time: '6.80' }],
  reactionTime: '0.15',
  splits: { ten: '1.82', twenty: '3.10', thirty: '4.20' }
}
const SAMPLE_STRENGTH: StrengthData = {
  deadlift1RM: '175', squat1RM: '150', powerClean: '100', broadJump: '2.80', hamstringTest: '12'
}
const SAMPLE_WELLNESS: WellnessData = {
  hipFlexion: 7, ankleDorsiflexion: 6, thoracicExtension: 8, sleepQuality: '7', doms: '4', rpe: '6',
  calories: '3200', proteinRatio: '30', carbRatio: '40', fatRatio: '30', hydration: '3.5',
  mealTiming: '3 main meals + 2 snacks', pastInjuries: 'Left hamstring strain (2023)', currentNiggles: 'Mild right hip tightness'
}
const SAMPLE_PLAN = {
  computed_metrics: {
    average_speed: { value: '9.52', unit: 'm/s', detail: 'Average speed across 100m sprint in 10.50s' },
    acceleration_score: { value: '7.8', rating: 'Good', detail: '10m split of 1.82s relative to 75kg body weight' },
    stride_balance: { value: '4.3 strides/sec', status: 'Optimal', detail: 'Stride frequency matches optimal range for 183cm height' },
    strength_ratio: { squat_ratio: '2.0x BW', deadlift_ratio: '2.3x BW', detail: 'Strong posterior chain dominance, good sprint power base' }
  },
  weekly_plan: {
    sprint_workouts: [{ day: 'Monday', session_name: 'Acceleration Development', warmup: '15 min dynamic warm-up: A-skips, B-skips, high knees, butt kicks, leg swings', exercises: [{ name: 'Block Starts', sets: '6', reps_or_distance: '30m', rest: '3 min', intensity: '95%', notes: 'Focus on drive phase, 45-degree body angle' }], cooldown: '10 min light jog + static stretching' }],
    strength_training: [{ day: 'Tuesday', session_name: 'Lower Body Power', exercises: [{ name: 'Back Squat', sets: '4', reps: '5', weight: '80% 1RM (120kg)', rest: '3 min', notes: 'Full depth, explosive concentric' }] }],
    mobility_routines: [{ focus_area: 'Hip Flexor Complex', exercises: [{ name: 'Half-Kneeling Hip Flexor Stretch', duration: '60 sec per side', sets: '3', notes: 'Posterior pelvic tilt, squeeze glute of trailing leg' }], frequency: 'Daily' }],
    recovery_protocols: [{ protocol: 'Cold Water Immersion', timing: 'Post-sprint sessions (within 30 min)', duration: '10 min at 10-12C', notes: 'Reduces inflammation and DOMS' }],
    nutrition_plan: {
      daily_calories: '3200 kcal', macro_split: '40% carbs (320g), 30% protein (240g), 30% fat (107g)', hydration: '3.5L water daily, electrolytes during training',
      meal_timing: [{ meal: 'Pre-Training', timing: '90 min before session', description: 'Oats with banana, honey, and whey protein (60g carbs, 30g protein)' }],
      supplements: [{ name: 'Creatine Monohydrate', dosage: '5g', timing: 'Post-workout with meal' }]
    }
  },
  priority_recommendations: [
    { priority: '1 - Improve Ankle Mobility', severity: 'High', action: 'Daily ankle mobility drills (ankle circles, wall ankle stretches, banded dorsiflexion)', target: 'Increase dorsiflexion ROM from 8/10 to 10/10 within 6 weeks', rationale: 'Limited ankle mobility restricts force application during push-off phase' },
    { priority: '2 - Address Hamstring Weakness', severity: 'Medium', action: 'Nordic hamstring curls 3x/week, Romanian deadlifts', target: 'Improve hamstring-to-quad ratio to 0.6 within 8 weeks', rationale: 'Previous hamstring strain indicates vulnerability' },
    { priority: '3 - Optimize Recovery', severity: 'Low', action: 'Increase sleep to 8+ hours, add post-training nutrition window', target: 'Improve sleep quality rating from 7 to 9', rationale: 'Better recovery enables higher training volume' }
  ]
}

const EMPTY_ATHLETE: AthleteData = { age: '', trainingLevel: '', height: '', weight: '', torsoLength: '', legLength: '' }
const EMPTY_SPRINT: SprintDataType = { strideFrequency: '', sprints: [{ distance: '', time: '' }], reactionTime: '', splits: { ten: '', twenty: '', thirty: '' } }
const EMPTY_STRENGTH: StrengthData = { deadlift1RM: '', squat1RM: '', powerClean: '', broadJump: '', hamstringTest: '' }
const EMPTY_WELLNESS: WellnessData = { hipFlexion: 5, ankleDorsiflexion: 5, thoracicExtension: 5, sleepQuality: '', doms: '', rpe: '', calories: '', proteinRatio: '', carbRatio: '', fatRatio: '', hydration: '', mealTiming: '', pastInjuries: '', currentNiggles: '' }

export default function Page() {
  const [activeSection, setActiveSection] = useState<SectionKey>('dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [sampleMode, setSampleMode] = useState(false)

  const [athleteData, setAthleteData] = useState<AthleteData>(EMPTY_ATHLETE)
  const [sprintData, setSprintData] = useState<SprintDataType>(EMPTY_SPRINT)
  const [strengthData, setStrengthData] = useState<StrengthData>(EMPTY_STRENGTH)
  const [wellnessData, setWellnessData] = useState<WellnessData>(EMPTY_WELLNESS)

  const [trainingPlan, setTrainingPlan] = useState<Record<string, unknown> | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasGenerated, setHasGenerated] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const [agentError, setAgentError] = useState<string | null>(null)

  const hasProfileData = !!(sampleMode ? SAMPLE_ATHLETE.age : athleteData.age) && !!(sampleMode ? SAMPLE_ATHLETE.trainingLevel : athleteData.trainingLevel)

  const currentAthlete = sampleMode ? SAMPLE_ATHLETE : athleteData
  const currentSprint = sampleMode ? SAMPLE_SPRINT : sprintData
  const currentStrength = sampleMode ? SAMPLE_STRENGTH : strengthData
  const currentWellness = sampleMode ? SAMPLE_WELLNESS : wellnessData
  const currentPlan = sampleMode && !hasGenerated ? SAMPLE_PLAN : trainingPlan

  const handleToggleSample = (checked: boolean) => {
    setSampleMode(checked)
    if (checked) {
      setAthleteData(SAMPLE_ATHLETE)
      setSprintData(SAMPLE_SPRINT)
      setStrengthData(SAMPLE_STRENGTH)
      setWellnessData(SAMPLE_WELLNESS)
    } else {
      setAthleteData(EMPTY_ATHLETE)
      setSprintData(EMPTY_SPRINT)
      setStrengthData(EMPTY_STRENGTH)
      setWellnessData(EMPTY_WELLNESS)
      if (!hasGenerated) {
        setTrainingPlan(null)
      }
    }
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    setAgentError(null)
    setActiveAgentId(AGENT_ID)
    const message = JSON.stringify({
      athlete_profile: {
        age: currentAthlete.age,
        training_level: currentAthlete.trainingLevel,
        height_cm: currentAthlete.height,
        weight_kg: currentAthlete.weight,
        torso_length_cm: currentAthlete.torsoLength,
        leg_length_cm: currentAthlete.legLength
      },
      sprint_data: {
        stride_frequency: currentSprint.strideFrequency,
        sprints: Array.isArray(currentSprint?.sprints) ? currentSprint.sprints : [],
        reaction_time: currentSprint.reactionTime,
        splits: currentSprint.splits
      },
      strength_profile: {
        deadlift_1rm: currentStrength.deadlift1RM,
        squat_1rm: currentStrength.squat1RM,
        power_clean: currentStrength.powerClean,
        broad_jump: currentStrength.broadJump,
        hamstring_test: currentStrength.hamstringTest
      },
      wellness_recovery: {
        hip_flexion: currentWellness.hipFlexion,
        ankle_dorsiflexion: currentWellness.ankleDorsiflexion,
        thoracic_extension: currentWellness.thoracicExtension,
        sleep_quality: currentWellness.sleepQuality,
        doms: currentWellness.doms,
        rpe: currentWellness.rpe,
        calories: currentWellness.calories,
        protein_ratio: currentWellness.proteinRatio,
        carb_ratio: currentWellness.carbRatio,
        fat_ratio: currentWellness.fatRatio,
        hydration: currentWellness.hydration,
        meal_timing: currentWellness.mealTiming,
        past_injuries: currentWellness.pastInjuries,
        current_niggles: currentWellness.currentNiggles
      }
    })

    try {
      const result = await callAIAgent(message, AGENT_ID)
      if (result.success && result?.response?.result) {
        setTrainingPlan(result.response.result as Record<string, unknown>)
        setHasGenerated(true)
        setActiveSection('dashboard')
      } else {
        setAgentError(result?.error ?? 'Failed to generate training plan')
      }
    } catch (err) {
      setAgentError('Network error while generating plan')
    } finally {
      setIsGenerating(false)
      setActiveAgentId(null)
    }
  }

  const showPlan = sampleMode && !hasGenerated

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background text-foreground flex">
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        <main className="flex-1 min-h-screen overflow-y-auto">
          {/* Top Bar */}
          <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3 ml-12 lg:ml-0">
              <h2 className="font-serif text-lg font-bold tracking-tight text-foreground">SprintForge</h2>
              <Badge variant="outline" className="text-xs border-accent/30 text-accent">AI Powered</Badge>
            </div>
            <div className="flex items-center gap-3">
              <Label htmlFor="sampleToggle" className="text-xs text-muted-foreground cursor-pointer">Sample Data</Label>
              <Switch id="sampleToggle" checked={sampleMode} onCheckedChange={handleToggleSample} />
            </div>
          </header>

          {/* Content */}
          <div className="p-6 max-w-7xl mx-auto">
            {activeSection === 'dashboard' && (
              <Dashboard
                trainingPlan={showPlan ? SAMPLE_PLAN : currentPlan}
                isGenerating={isGenerating}
                hasGenerated={showPlan || hasGenerated}
                onGenerate={handleGenerate}
                hasProfileData={hasProfileData}
                activeAgentId={activeAgentId}
                error={agentError}
              />
            )}
            {activeSection === 'profile' && (
              <AthleteProfile athleteData={currentAthlete} setAthleteData={setAthleteData} onSave={() => {}} />
            )}
            {activeSection === 'sprint' && (
              <SprintData sprintData={currentSprint} setSprintData={setSprintData} onSave={() => {}} />
            )}
            {activeSection === 'strength' && (
              <StrengthProfile strengthData={currentStrength} setStrengthData={setStrengthData} onSave={() => {}} />
            )}
            {activeSection === 'wellness' && (
              <WellnessRecovery wellnessData={currentWellness} setWellnessData={setWellnessData} onSave={() => {}} />
            )}
          </div>

          {/* Agent Status Footer */}
          <footer className="border-t border-border px-6 py-3 mt-auto">
            <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${activeAgentId ? 'bg-accent animate-pulse' : 'bg-muted-foreground/40'}`} />
                  <span className="text-muted-foreground">Sprint Training Plan Agent</span>
                </div>
                <Separator orientation="vertical" className="h-4" />
                <span className="text-muted-foreground font-mono">{AGENT_ID}</span>
              </div>
              <div className="flex items-center gap-2">
                {activeAgentId ? (
                  <span className="text-accent flex items-center gap-1"><Activity className="h-3 w-3" /> Processing</span>
                ) : (
                  <span className="text-muted-foreground flex items-center gap-1"><Zap className="h-3 w-3" /> Ready</span>
                )}
              </div>
            </div>
          </footer>
        </main>
      </div>
    </ErrorBoundary>
  )
}
