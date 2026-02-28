'use client'

import React, { useState } from 'react'
import { Zap, TrendingUp, Activity, Target, Loader2, AlertTriangle, ArrowRight, ChevronDown, ChevronRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

interface TrainingPlan {
  computed_metrics?: {
    average_speed?: { value?: string; unit?: string; detail?: string }
    acceleration_score?: { value?: string; rating?: string; detail?: string }
    stride_balance?: { value?: string; status?: string; detail?: string }
    strength_ratio?: { squat_ratio?: string; deadlift_ratio?: string; detail?: string }
  }
  weekly_plan?: {
    sprint_workouts?: Array<{
      day?: string; session_name?: string; warmup?: string; cooldown?: string
      exercises?: Array<{ name?: string; sets?: string; reps_or_distance?: string; rest?: string; intensity?: string; notes?: string }>
    }>
    strength_training?: Array<{
      day?: string; session_name?: string
      exercises?: Array<{ name?: string; sets?: string; reps?: string; weight?: string; rest?: string; notes?: string }>
    }>
    mobility_routines?: Array<{
      focus_area?: string; frequency?: string
      exercises?: Array<{ name?: string; duration?: string; sets?: string; notes?: string }>
    }>
    recovery_protocols?: Array<{ protocol?: string; timing?: string; duration?: string; notes?: string }>
    nutrition_plan?: {
      daily_calories?: string; macro_split?: string; hydration?: string
      meal_timing?: Array<{ meal?: string; timing?: string; description?: string }>
      supplements?: Array<{ name?: string; dosage?: string; timing?: string }>
    }
  }
  priority_recommendations?: Array<{ priority?: string; severity?: string; action?: string; target?: string; rationale?: string }>
}

interface DashboardProps {
  trainingPlan: TrainingPlan | null
  isGenerating: boolean
  hasGenerated: boolean
  onGenerate: () => void
  hasProfileData: boolean
  activeAgentId: string | null
  error: string | null
}

function MetricCard({ icon, label, value, detail, extra }: { icon: React.ReactNode; label: string; value: string; detail: string; extra?: string }) {
  return (
    <Card className="bg-card shadow-md hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="h-10 w-10 rounded-lg bg-accent/15 flex items-center justify-center">{icon}</div>
          <span className="font-mono text-2xl font-bold tracking-tight text-foreground">{value}</span>
        </div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        {extra && <p className="text-xs text-accent font-medium mt-1">{extra}</p>}
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{detail}</p>
      </CardContent>
    </Card>
  )
}

function SeverityBadge({ severity }: { severity: string }) {
  const s = (severity ?? '').toLowerCase()
  if (s === 'high') return <Badge variant="destructive" className="text-xs">High</Badge>
  if (s === 'medium') return <Badge className="bg-amber-600/20 text-amber-400 border-amber-500/30 text-xs">Medium</Badge>
  return <Badge className="bg-accent/20 text-accent border-accent/30 text-xs">Low</Badge>
}

function SprintWorkoutDay({ workout }: { workout: NonNullable<TrainingPlan['weekly_plan']>['sprint_workouts'] extends Array<infer T> ? T : never }) {
  const [open, setOpen] = useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger asChild>
        <button className="w-full flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary/80 transition-colors text-left">
          <div>
            <span className="font-semibold text-sm text-foreground">{workout?.day ?? 'Day'}</span>
            <span className="text-muted-foreground text-sm ml-2">{workout?.session_name ?? ''}</span>
          </div>
          {open ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        </button>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-3 space-y-3 px-1">
        {workout?.warmup && (
          <div className="text-xs"><span className="font-medium text-accent">Warm-up:</span> <span className="text-muted-foreground">{workout.warmup}</span></div>
        )}
        {Array.isArray(workout?.exercises) && workout.exercises.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-left py-2 pr-2 font-medium">Exercise</th>
                  <th className="text-left py-2 pr-2 font-medium">Sets</th>
                  <th className="text-left py-2 pr-2 font-medium">Reps/Dist</th>
                  <th className="text-left py-2 pr-2 font-medium">Rest</th>
                  <th className="text-left py-2 pr-2 font-medium">Intensity</th>
                  <th className="text-left py-2 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody>
                {workout.exercises.map((ex, j) => (
                  <tr key={j} className="border-b border-border/50">
                    <td className="py-2 pr-2 font-medium text-foreground">{ex?.name ?? ''}</td>
                    <td className="py-2 pr-2 text-muted-foreground">{ex?.sets ?? ''}</td>
                    <td className="py-2 pr-2 text-muted-foreground">{ex?.reps_or_distance ?? ''}</td>
                    <td className="py-2 pr-2 text-muted-foreground">{ex?.rest ?? ''}</td>
                    <td className="py-2 pr-2"><Badge variant="outline" className="text-xs">{ex?.intensity ?? ''}</Badge></td>
                    <td className="py-2 text-muted-foreground">{ex?.notes ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {workout?.cooldown && (
          <div className="text-xs"><span className="font-medium text-accent">Cool-down:</span> <span className="text-muted-foreground">{workout.cooldown}</span></div>
        )}
      </CollapsibleContent>
    </Collapsible>
  )
}

export default function Dashboard({ trainingPlan, isGenerating, hasGenerated, onGenerate, hasProfileData, activeAgentId, error }: DashboardProps) {
  const metrics = trainingPlan?.computed_metrics
  const plan = trainingPlan?.weekly_plan
  const recs = trainingPlan?.priority_recommendations

  if (isGenerating) {
    return (
      <div className="space-y-6">
        <h2 className="font-serif text-2xl font-bold tracking-tight">Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => (
            <Card key={i} className="bg-card"><CardContent className="p-5 space-y-3">
              <Skeleton className="h-10 w-10 rounded-lg" />
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-3/4" />
            </CardContent></Card>
          ))}
        </div>
        <Card className="bg-card"><CardContent className="p-8 flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-accent" />
          <p className="text-muted-foreground">Generating your personalized training plan...</p>
          <p className="text-xs text-muted-foreground">This may take a minute while the AI analyzes your data</p>
        </CardContent></Card>
      </div>
    )
  }

  if (!hasGenerated || !trainingPlan) {
    return (
      <div className="space-y-6">
        <h2 className="font-serif text-2xl font-bold tracking-tight">Dashboard</h2>
        <Card className="bg-card shadow-md">
          <CardContent className="p-8 text-center space-y-4">
            <div className="h-16 w-16 rounded-2xl bg-accent/15 flex items-center justify-center mx-auto">
              <Zap className="h-8 w-8 text-accent" />
            </div>
            <h3 className="font-serif text-xl font-bold">Ready to Build Your Training Plan</h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Fill out your Athlete Profile, Sprint Data, Strength Profile, and Wellness sections. Then generate your personalized sprint training plan powered by AI.
            </p>
            {error && (
              <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg justify-center">
                <AlertTriangle className="h-4 w-4" /> {error}
              </div>
            )}
            <Button
              onClick={onGenerate}
              disabled={!hasProfileData}
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 text-base"
            >
              <Zap className="h-5 w-5 mr-2" /> Generate Training Plan
            </Button>
            {!hasProfileData && (
              <p className="text-xs text-muted-foreground">Complete your Athlete Profile first to enable plan generation</p>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-2xl font-bold tracking-tight">Dashboard</h2>
        <Button onClick={onGenerate} variant="outline" size="sm" className="border-accent/30 text-accent hover:bg-accent/10">
          <Zap className="h-4 w-4 mr-1" /> Regenerate
        </Button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
          <AlertTriangle className="h-4 w-4" /> {error}
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon={<Zap className="h-5 w-5 text-accent" />}
          label="Average Speed"
          value={metrics?.average_speed?.value ?? '--'}
          detail={metrics?.average_speed?.detail ?? ''}
          extra={metrics?.average_speed?.unit ?? ''}
        />
        <MetricCard
          icon={<TrendingUp className="h-5 w-5 text-accent" />}
          label="Acceleration Score"
          value={metrics?.acceleration_score?.value ?? '--'}
          detail={metrics?.acceleration_score?.detail ?? ''}
          extra={metrics?.acceleration_score?.rating ?? ''}
        />
        <MetricCard
          icon={<Activity className="h-5 w-5 text-accent" />}
          label="Stride Balance"
          value={metrics?.stride_balance?.value ?? '--'}
          detail={metrics?.stride_balance?.detail ?? ''}
          extra={metrics?.stride_balance?.status ?? ''}
        />
        <MetricCard
          icon={<Target className="h-5 w-5 text-accent" />}
          label="Strength Ratio"
          value={metrics?.strength_ratio?.squat_ratio ?? '--'}
          detail={metrics?.strength_ratio?.detail ?? ''}
          extra={`DL: ${metrics?.strength_ratio?.deadlift_ratio ?? '--'}`}
        />
      </div>

      {/* Main content: Weekly Plan + Recommendations */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Weekly Training Plan Tabs */}
        <div className="xl:col-span-2">
          <Card className="bg-card shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Weekly Training Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="sprints" className="w-full">
                <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-secondary/50 p-1">
                  <TabsTrigger value="sprints" className="text-xs flex-1">Sprints</TabsTrigger>
                  <TabsTrigger value="strength" className="text-xs flex-1">Strength</TabsTrigger>
                  <TabsTrigger value="mobility" className="text-xs flex-1">Mobility</TabsTrigger>
                  <TabsTrigger value="recovery" className="text-xs flex-1">Recovery</TabsTrigger>
                  <TabsTrigger value="nutrition" className="text-xs flex-1">Nutrition</TabsTrigger>
                </TabsList>

                {/* Sprint Workouts */}
                <TabsContent value="sprints" className="mt-4">
                  <ScrollArea className="max-h-[500px] pr-2">
                    <div className="space-y-3">
                      {Array.isArray(plan?.sprint_workouts) && plan.sprint_workouts.length > 0 ? (
                        plan.sprint_workouts.map((w, i) => <SprintWorkoutDay key={i} workout={w} />)
                      ) : (
                        <p className="text-sm text-muted-foreground py-4 text-center">No sprint workouts in plan</p>
                      )}
                    </div>
                  </ScrollArea>
                </TabsContent>

                {/* Strength Training */}
                <TabsContent value="strength" className="mt-4">
                  <ScrollArea className="max-h-[500px] pr-2">
                    <div className="space-y-3">
                      {Array.isArray(plan?.strength_training) && plan.strength_training.length > 0 ? (
                        plan.strength_training.map((st, i) => (
                          <div key={i} className="space-y-2">
                            <div className="p-3 rounded-lg bg-secondary/50">
                              <span className="font-semibold text-sm">{st?.day ?? 'Day'}</span>
                              <span className="text-muted-foreground text-sm ml-2">{st?.session_name ?? ''}</span>
                            </div>
                            {Array.isArray(st?.exercises) && st.exercises.length > 0 && (
                              <div className="overflow-x-auto px-1">
                                <table className="w-full text-xs">
                                  <thead><tr className="border-b border-border text-muted-foreground">
                                    <th className="text-left py-2 pr-2 font-medium">Exercise</th>
                                    <th className="text-left py-2 pr-2 font-medium">Sets</th>
                                    <th className="text-left py-2 pr-2 font-medium">Reps</th>
                                    <th className="text-left py-2 pr-2 font-medium">Weight</th>
                                    <th className="text-left py-2 pr-2 font-medium">Rest</th>
                                    <th className="text-left py-2 font-medium">Notes</th>
                                  </tr></thead>
                                  <tbody>
                                    {st.exercises.map((ex, j) => (
                                      <tr key={j} className="border-b border-border/50">
                                        <td className="py-2 pr-2 font-medium text-foreground">{ex?.name ?? ''}</td>
                                        <td className="py-2 pr-2 text-muted-foreground">{ex?.sets ?? ''}</td>
                                        <td className="py-2 pr-2 text-muted-foreground">{ex?.reps ?? ''}</td>
                                        <td className="py-2 pr-2 text-muted-foreground">{ex?.weight ?? ''}</td>
                                        <td className="py-2 pr-2 text-muted-foreground">{ex?.rest ?? ''}</td>
                                        <td className="py-2 text-muted-foreground">{ex?.notes ?? ''}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground py-4 text-center">No strength training in plan</p>
                      )}
                    </div>
                  </ScrollArea>
                </TabsContent>

                {/* Mobility Routines */}
                <TabsContent value="mobility" className="mt-4">
                  <ScrollArea className="max-h-[500px] pr-2">
                    <div className="space-y-4">
                      {Array.isArray(plan?.mobility_routines) && plan.mobility_routines.length > 0 ? (
                        plan.mobility_routines.map((mr, i) => (
                          <Card key={i} className="bg-secondary/30">
                            <CardContent className="p-4 space-y-3">
                              <div className="flex items-center justify-between">
                                <h4 className="font-semibold text-sm">{mr?.focus_area ?? 'Focus Area'}</h4>
                                <Badge variant="outline" className="text-xs">{mr?.frequency ?? ''}</Badge>
                              </div>
                              {Array.isArray(mr?.exercises) && mr.exercises.map((ex, j) => (
                                <div key={j} className="text-xs space-y-1 pl-3 border-l-2 border-accent/30">
                                  <p className="font-medium text-foreground">{ex?.name ?? ''}</p>
                                  <p className="text-muted-foreground">{ex?.duration ?? ''} | {ex?.sets ?? ''} sets</p>
                                  {ex?.notes && <p className="text-muted-foreground italic">{ex.notes}</p>}
                                </div>
                              ))}
                            </CardContent>
                          </Card>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground py-4 text-center">No mobility routines in plan</p>
                      )}
                    </div>
                  </ScrollArea>
                </TabsContent>

                {/* Recovery Protocols */}
                <TabsContent value="recovery" className="mt-4">
                  <ScrollArea className="max-h-[500px] pr-2">
                    <div className="space-y-3">
                      {Array.isArray(plan?.recovery_protocols) && plan.recovery_protocols.length > 0 ? (
                        plan.recovery_protocols.map((rp, i) => (
                          <div key={i} className="p-4 rounded-lg bg-secondary/30 space-y-2">
                            <h4 className="font-semibold text-sm text-foreground">{rp?.protocol ?? ''}</h4>
                            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                              <span><span className="font-medium text-accent">Timing:</span> {rp?.timing ?? ''}</span>
                              <span><span className="font-medium text-accent">Duration:</span> {rp?.duration ?? ''}</span>
                            </div>
                            {rp?.notes && <p className="text-xs text-muted-foreground">{rp.notes}</p>}
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground py-4 text-center">No recovery protocols in plan</p>
                      )}
                    </div>
                  </ScrollArea>
                </TabsContent>

                {/* Nutrition Plan */}
                <TabsContent value="nutrition" className="mt-4">
                  <ScrollArea className="max-h-[500px] pr-2">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3 rounded-lg bg-secondary/50 text-center">
                          <p className="text-xs text-muted-foreground">Daily Calories</p>
                          <p className="font-mono font-bold text-foreground">{plan?.nutrition_plan?.daily_calories ?? '--'}</p>
                        </div>
                        <div className="p-3 rounded-lg bg-secondary/50 text-center">
                          <p className="text-xs text-muted-foreground">Macro Split</p>
                          <p className="font-mono text-sm font-medium text-foreground">{plan?.nutrition_plan?.macro_split ?? '--'}</p>
                        </div>
                        <div className="p-3 rounded-lg bg-secondary/50 text-center">
                          <p className="text-xs text-muted-foreground">Hydration</p>
                          <p className="font-mono text-sm font-medium text-foreground">{plan?.nutrition_plan?.hydration ?? '--'}</p>
                        </div>
                      </div>

                      {Array.isArray(plan?.nutrition_plan?.meal_timing) && plan.nutrition_plan.meal_timing.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Meal Timing</h4>
                          <div className="space-y-2">
                            {plan.nutrition_plan.meal_timing.map((m, i) => (
                              <div key={i} className="flex items-start gap-3 text-xs p-2 rounded bg-secondary/30">
                                <Badge variant="outline" className="text-xs whitespace-nowrap">{m?.meal ?? ''}</Badge>
                                <div>
                                  <p className="text-muted-foreground font-medium">{m?.timing ?? ''}</p>
                                  <p className="text-muted-foreground">{m?.description ?? ''}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {Array.isArray(plan?.nutrition_plan?.supplements) && plan.nutrition_plan.supplements.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-sm mb-2">Supplements</h4>
                          <div className="overflow-x-auto">
                            <table className="w-full text-xs">
                              <thead><tr className="border-b border-border text-muted-foreground">
                                <th className="text-left py-2 pr-2 font-medium">Name</th>
                                <th className="text-left py-2 pr-2 font-medium">Dosage</th>
                                <th className="text-left py-2 font-medium">Timing</th>
                              </tr></thead>
                              <tbody>
                                {plan.nutrition_plan.supplements.map((s, i) => (
                                  <tr key={i} className="border-b border-border/50">
                                    <td className="py-2 pr-2 font-medium text-foreground">{s?.name ?? ''}</td>
                                    <td className="py-2 pr-2 text-muted-foreground">{s?.dosage ?? ''}</td>
                                    <td className="py-2 text-muted-foreground">{s?.timing ?? ''}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Priority Recommendations */}
        <div className="xl:col-span-1">
          <Card className="bg-card shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Priority Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="max-h-[500px] pr-2">
                <div className="space-y-4">
                  {Array.isArray(recs) && recs.length > 0 ? (
                    recs.map((rec, i) => (
                      <div key={i} className="p-4 rounded-lg bg-secondary/30 space-y-2 border border-border/50">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-sm text-foreground leading-tight">{rec?.priority ?? ''}</h4>
                          <SeverityBadge severity={rec?.severity ?? 'Low'} />
                        </div>
                        <Separator className="my-1" />
                        <div className="space-y-1 text-xs">
                          <div className="flex items-start gap-2">
                            <ArrowRight className="h-3 w-3 text-accent mt-0.5 flex-shrink-0" />
                            <span className="text-foreground">{rec?.action ?? ''}</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <Target className="h-3 w-3 text-accent mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{rec?.target ?? ''}</span>
                          </div>
                        </div>
                        {rec?.rationale && (
                          <p className="text-xs text-muted-foreground italic mt-2 leading-relaxed">{rec.rationale}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground py-4 text-center">No recommendations available</p>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
