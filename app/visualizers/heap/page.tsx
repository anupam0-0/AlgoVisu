"use client"

import { useState, useEffect } from "react"
import { VisualizerLayout } from "../../../components/visualizer-layout"
import { PseudocodeBlock } from "@/components/pseudocode-block"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../components/ui/card"
import { Badge } from "../../../components/ui/badge"
import { Plus, X, BarChart3, Zap, Volume2, VolumeX } from "lucide-react"

import { useAudioNarration } from "../../../lib/hooks/useAudioNarration"
import { VideoEmbed } from "../../../components/ui/video-embed"
import {
  HeapType,
  HeapStep,
  insertIntoHeap,
  extractHeapRoot,
  buildHeap,
} from "../../../lib/algorithms/heap"

const pseudocode = [
  "function insert(value):",
  "  heap.push(value)",
  "  heapifyUp(heap.length - 1)",
  "",
  "function heapifyUp(index):",
  "  while index > 0:",
  "    parent = (index - 1) // 2",
  "    if satisfiesHeapProperty(parent, index): break",
  "    swap(heap[parent], heap[index])",
  "    index = parent",
  "",
  "function extractRoot():",
  "  if heap empty: return null",
  "  root = heap[0]",
  "  heap[0] = heap.pop()",
  "  heapifyDown(0)",
  "  return root",
  "",
  "function heapifyDown(index):",
  "  while true:",
  "    left = 2*index + 1",
  "    right = 2*index + 2",
  "    bestChild = chooseChildByHeapType(left, right)", // min: smaller; max: larger
  "    if bestChild out of range or satisfiesHeapProperty(index, bestChild): break",
  "    swap(heap[index], heap[bestChild])",
  "    index = bestChild",
  "",
  "// Floyd's Build-Heap (O(n))",
  "function buildHeap(arr):",
  "  heap = arr",
  "  start = floor(heap.length / 2) - 1",
  "  for i = start down to 0:",
  "    heapifyDown(i)",
]

export default function HeapVisualizer() {
  const [heapType, setHeapType] = useState<HeapType>("min")
  const [heap, setHeap] = useState<number[]>([])
  const [inputValue, setInputValue] = useState("")
  const [arrayInput, setArrayInput] = useState("")
  const [steps, setSteps] = useState<HeapStep[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [currentCodeLine, setCurrentCodeLine] = useState<number>(-1)

  const { isAudioEnabled, toggleAudio, announce, stop } = useAudioNarration()

  const applications = [
    {
      title: "Priority Queues",
      description: "Heaps power efficient priority queue implementations",
      examples: ["Task scheduling", "OS process management", "Event-driven simulations"],
    },
    {
      title: "Dijkstra’s Algorithm",
      description: "Min-heaps optimize shortest-path computation",
      examples: ["GPS navigation", "Network routing", "Game AI pathfinding"],
    },
    {
      title: "Heap Sort",
      description: "In-place O(n log n) sorting algorithm",
      examples: ["Embedded systems", "Real-time systems", "Memory-constrained environments"],
    },
  ]

  const resetHeap = () => {
    setHeap([])
    setSteps([])
    setCurrentStep(0)
    setCurrentCodeLine(-1)
    stop()
  }

  const handleHeapTypeChange = (nextType: HeapType) => {
    if (nextType === heapType) return
    setHeapType(nextType)
    if (heap.length > 0) {
      const result = buildHeap(heap, nextType)
      setHeap(result.heap)
      setSteps(result.steps)
      setCurrentStep(0)
      announce(`Switched to ${nextType}-heap and rebuilt heap`)
    } else {
      setSteps([])
      setCurrentStep(0)
      setCurrentCodeLine(-1)
    }
  }

  // --- Insert (heapify up) ---
  const handleInsert = () => {
    if (inputValue.trim() === "") return
    const val = Number(inputValue)
    if (!Number.isFinite(val)) return

    const result = insertIntoHeap(heap, val, heapType)
    setHeap(result.heap)
    setSteps(result.steps)
    setCurrentStep(0)
    setInputValue("")
    announce(`Inserted ${val}`)
  }

  // --- Extract root (heapify down) ---
  const handleExtract = () => {
    if (heap.length === 0) return

    const result = extractHeapRoot(heap, heapType)
    setHeap(result.heap)
    setSteps(result.steps)
    setCurrentStep(0)
    if (result.extracted !== null && result.extracted !== undefined) {
      announce(`Extracted root ${result.extracted}`)
    }
  }

  // --- Build heap (Floyd) ---
  const buildHeapFromArray = () => {
    const arr = arrayInput
      .split(",")
      .map(s => s.trim())
      .filter(s => s !== "")
      .map(Number)
      .filter(n => Number.isFinite(n))

    if (arr.length === 0) return

    const result = buildHeap(arr, heapType)
    setHeap(result.heap)
    setSteps(result.steps)
    setCurrentStep(0)
    setArrayInput("")
    announce(`Built heap from array`)
  }

  const stepForward = () => {
    setCurrentStep(prev => {
      const next = Math.min(prev + 1, steps.length - 1)
      if (steps[next]?.description) {
        announce(steps[next].description)
      }
      return next
    })
  }

  const stepBack = () => setCurrentStep(prev => Math.max(prev - 1, 0))
  const reset = () => resetHeap()

  useEffect(() => {
    if (steps[currentStep]) {
      setCurrentCodeLine(steps[currentStep].codeLine)
    }
  }, [currentStep, steps])

  const currentStepData = steps[currentStep] || {
    description: "Ready to perform an operation.",
    heap,
    highlightedIndices: [],
    codeLine: -1,
  }

  const renderHeap = () => {
    if (currentStepData.heap.length === 0) {
      return <div className="text-muted-foreground italic">Heap is empty</div>
    }
    return (
      <div className="flex flex-wrap gap-2 justify-center">
        {currentStepData.heap.map((val, i) => (
          <div
            key={i}
            className={`w-12 h-12 flex items-center justify-center rounded font-mono text-sm xl:text-base border border-black
              ${currentStepData.highlightedIndices.includes(i)
                ? "bg-primary/10 bg-orange-400 font-semibold "
                : "bg-background bg-red-400 shadow-lg font-semibold tracking-wider text-neutral-50"}
            `}
          >
            {val}
          </div>
        ))}
      </div>
    )
  }

  const HeapConcepts = (
    <div className="space-y-6">
      <Card className="bg-card shadow-md border border-border rounded-2xl">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-foreground">
            What is a Heap?
          </CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground leading-relaxed space-y-4 text-sm md:text-base">
          <p>
            A <strong>Heap</strong> is a specialized tree-based data structure that strictly satisfies the <em>Heap Property</em>. While conceptually a completely filled Binary Tree, it is almost always implemented under the hood as a flat, contiguous Array for extreme memory and cache efficiency.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            <div className="p-3 bg-muted/30 border rounded-lg">
              <h4 className="font-semibold text-foreground mb-1">Min-Heap</h4>
              <p className="text-xs">The value of any parent node must always be <strong>less than or equal to</strong> the values of its children. The absolute minimum element is invariably at the root.</p>
            </div>
            <div className="p-3 bg-muted/30 border rounded-lg">
              <h4 className="font-semibold text-foreground mb-1">Max-Heap</h4>
              <p className="text-xs">The value of any parent node must always be <strong>greater than or equal to</strong> the values of its children. The absolute maximum element sits securely at the root.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-card shadow-md border border-border rounded-2xl flex flex-col hover:border-primary/50 transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Array Representation
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed space-y-4 text-sm flex-1">
            <p>
              Because a Heap is a <em>Complete Binary Tree</em> (all levels are maximally filled except possibly the last, which is filled left-to-right), there are absolutely no gaps. This allows us to navigate the tree entirely using fast mathematical indices rather than slow memory pointers.
            </p>
            <div className="bg-gray-900 border border-border p-3 rounded-md shadow-sm">
              <h4 className="font-semibold text-gray-300 text-xs uppercase tracking-wider mb-2">0-Indexed Math Formulas:</h4>
              <ul className="list-none space-y-2 font-mono text-xs text-green-400">
                <li><span className="text-gray-400">Parent      =</span> Math.floor((i - 1) / 2)</li>
                <li><span className="text-gray-400">Left Child  =</span> (2 * i) + 1</li>
                <li><span className="text-gray-400">Right Child =</span> (2 * i) + 2</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-md border border-border rounded-2xl flex flex-col hover:border-primary/50 transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Core Operations & Complexity
            </CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed space-y-4 text-sm flex-1 flex flex-col justify-between">
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <div>
                  <span className="font-semibold text-foreground">Insert</span> <Badge variant="secondary" className="ml-1 text-[10px] font-mono">O(log n)</Badge>
                </div>
                <p className="text-xs mt-1">Append the new value to the absolute very end of the array, then bubble it upwards (<em>Heapify-Up</em>) by continuously swapping with its parent until the Heap Property is restored.</p>
              </li>
              <li>
                <div>
                  <span className="font-semibold text-foreground">Extract Root</span> <Badge variant="secondary" className="ml-1 text-[10px] font-mono">O(log n)</Badge>
                </div>
                <p className="text-xs mt-1">Remove the root. Take the absolute last element in the array and forcefully place it at the root. Then, bubble it downwards (<em>Heapify-Down</em>) by swapping with its optimal child.</p>
              </li>
              <li>
                <div>
                  <span className="font-semibold text-foreground">Floyd's Build-Heap</span> <Badge variant="secondary" className="ml-1 text-[10px] font-mono text-green-600 dark:text-green-400">O(n)</Badge>
                </div>
                <p className="text-xs mt-1">Astonishingly, converting an entirely random, unsorted array into a perfectly valid heap structure only takes linear <code>O(n)</code> time using Floyd's algorithm, not the naive <code>O(n log n)</code>.</p>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 bg-muted/20 border-l-4 border-amber-500 p-4 rounded-r-lg">
        <h4 className="font-semibold text-amber-600 dark:text-amber-400 mb-2">Crucial Distinction: Heaps vs Sorting</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          A common misconception is that a Heap is a fully sorted array. <strong>It is not.</strong> A Heap only guarantees that parents are greater/less than their children. Siblings have absolutely no guaranteed relationship to each other. If you read a Heap array from index 0 to N-1, the numbers will likely not be sorted. It is only by repeatedly extracting the root that you get elements in a sorted order (which is precisely how <strong>Heap Sort</strong> functions).
        </p>
      </div>

      <div className="mt-6 mb-6">
        <VideoEmbed youtubeId="t0Cq6tVNRBA" title="Data Structures: Heaps (HackerRank)" />
      </div>
    </div>
  );

  return (
    <VisualizerLayout
      title="Heap Visualizer"
      description="Understand min-heaps and max-heaps, heapify operations, and priority queue implementations"
      difficulty="Intermediate"
      isPlaying={false}
      onPlay={() => { }}
      onPause={() => { }}
      onStepBack={stepBack}
      onStepForward={stepForward}
      onReset={reset}
      currentStep={currentStep}
      totalSteps={steps.length}
      complexity={{
        time: "Insert/Extract: O(log n), Build-Heap: O(n), Peek: O(1)",
        space: "O(n)",
      }}
      applications={applications}
      concepts={HeapConcepts}
    >
      <div className="w-full space-y-6">

        <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleAudio}
            title={isAudioEnabled ? "Disable Narration" : "Enable Narration"}
            className={`flex items-center gap-2 ${isAudioEnabled ? 'bg-green-100/50 text-green-600 border-green-200 hover:bg-green-200/50 hover:text-green-700' : 'text-muted-foreground hover:bg-muted'}`}
          >
            {isAudioEnabled ? <><Volume2 className="h-4 w-4" /> Audio On</> : <><VolumeX className="h-4 w-4" /> Audio Off</>}
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Heap Type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant={heapType === "min" ? "default" : "outline"}
                size="sm"
                onClick={() => handleHeapTypeChange("min")}
                className="w-full justify-start"
              >
                Min-Heap
              </Button>
              <Button
                variant={heapType === "max" ? "default" : "outline"}
                size="sm"
                onClick={() => handleHeapTypeChange("max")}
                className="w-full justify-start"
              >
                Max-Heap
              </Button>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Operations</CardTitle>
            </CardHeader>
            <CardContent className="flex gap-2 flex-wrap">
              <Input
                type="number"
                placeholder="Value"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 min-w-[120px]"
              />
              <Button onClick={handleInsert} className="gap-1">
                <Plus className="h-4 w-4" /> Insert
              </Button>
              <Button variant="destructive" onClick={handleExtract} className="gap-1">
                <Zap className="h-4 w-4" /> Extract Root
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Reset</CardTitle>
            </CardHeader>
            <CardContent>
              <Button onClick={reset} className="w-full" variant="outline">
                Clear Heap
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-lg">Build Heap from Array</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2 flex-wrap">
            <Input
              placeholder="e.g., 4,10,3,5,1"
              value={arrayInput}
              onChange={(e) => setArrayInput(e.target.value)}
              className="flex-1 min-w-[200px]"
            />
            <Button onClick={buildHeapFromArray} className="gap-1">
              <BarChart3 className="h-4 w-4" /> Build Heap
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Heap ({heapType})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="min-h-24 p-4 bg-muted/10 rounded-lg flex items-center justify-center">
              {renderHeap()}
            </div>
          </CardContent>
        </Card>

        <PseudocodeBlock lines={pseudocode} activeLine={currentCodeLine} />

        {steps.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Current Step</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm p-3 bg-muted/60 rounded-lg border border-border text-foreground">
                {currentStepData.description}
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded border-2 border-primary bg-primary/10 bg-orange-200"></div>
                <span>Highlighted Node</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono">42</Badge>
                <span>Heap Element</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </VisualizerLayout>
  )
}
