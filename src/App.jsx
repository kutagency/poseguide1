import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Camera,
  Crown,
  Home,
  Layers3,
  User,
  Sparkles,
  Heart,
  Plane,
  Briefcase,
  Users,
  ChevronRight,
  Lock,
  Zap,
  RotateCcw,
  CheckCircle2,
  Flashlight,
  Image as ImageIcon,
  ShieldCheck,
  X,
  RefreshCcw,
  Search,
  Bookmark,
  Settings,
  Bell,
  Star,
  Wand2,
  Download,
  Check,
  Clock3,
} from 'lucide-react'

const goals = [
  { id: 'casual', title: 'Casual', subtitle: 'Natural everyday shots', icon: Sparkles },
  { id: 'social', title: 'Social Media', subtitle: 'Standout content', icon: Zap },
  { id: 'profile', title: 'Profile Photo', subtitle: 'Clean and confident', icon: Briefcase },
  { id: 'travel', title: 'Travel', subtitle: 'Scenic poses', icon: Plane },
  { id: 'couple', title: 'Couple', subtitle: 'Balanced two-person shots', icon: Heart },
  { id: 'fullbody', title: 'Full Body', subtitle: 'Better posture and angles', icon: User },
]

const poseGallery = {
  casual: [
    { bg: 'from-amber-300 via-orange-200 to-zinc-900' },
    { bg: 'from-rose-300 via-orange-100 to-zinc-900' },
  ],
  social: [
    { bg: 'from-fuchsia-300 via-violet-200 to-zinc-950' },
    { bg: 'from-sky-300 via-indigo-200 to-zinc-950' },
  ],
  profile: [
    { bg: 'from-stone-200 via-zinc-100 to-zinc-900' },
    { bg: 'from-slate-300 via-gray-100 to-zinc-950' },
  ],
  travel: [
    { bg: 'from-cyan-300 via-blue-200 to-zinc-950' },
    { bg: 'from-emerald-300 via-lime-200 to-zinc-950' },
  ],
  couple: [
    { bg: 'from-pink-300 via-rose-200 to-zinc-950' },
    { bg: 'from-red-300 via-orange-100 to-zinc-950' },
  ],
  fullbody: [
    { bg: 'from-neutral-300 via-zinc-100 to-zinc-950' },
    { bg: 'from-amber-200 via-stone-100 to-zinc-950' },
  ],
}

const poses = [
  { id: 1, title: 'Soft Smile', category: 'casual', difficulty: 'Easy', premium: false, tip: 'Relax your shoulders and lift your chin slightly.', saves: '12.8k', duration: '20 sec', mood: 'Soft' },
  { id: 2, title: 'Street Angle', category: 'social', difficulty: 'Medium', premium: true, tip: 'Turn your body 30° and keep one foot slightly forward.', saves: '18.4k', duration: '25 sec', mood: 'Bold' },
  { id: 3, title: 'Clean Portrait', category: 'profile', difficulty: 'Easy', premium: false, tip: 'Face the light source and keep your jaw relaxed.', saves: '9.7k', duration: '18 sec', mood: 'Clean' },
  { id: 4, title: 'Window Lean', category: 'travel', difficulty: 'Medium', premium: true, tip: 'Shift your weight to one side and keep your elbows natural.', saves: '14.6k', duration: '22 sec', mood: 'Airy' },
  { id: 5, title: 'Close Balance', category: 'couple', difficulty: 'Easy', premium: false, tip: 'Stand close, angle slightly inward, and relax your hands.', saves: '11.3k', duration: '20 sec', mood: 'Warm' },
  { id: 6, title: 'Walk Frame', category: 'fullbody', difficulty: 'Hard', premium: true, tip: 'Take a slow step and keep your shoulders level.', saves: '7.2k', duration: '30 sec', mood: 'Dynamic' },
  { id: 7, title: 'Mirror Balance', category: 'social', difficulty: 'Easy', premium: false, tip: 'Keep your phone low and your shoulder line clean.', saves: '21.1k', duration: '17 sec', mood: 'Trend' },
  { id: 8, title: 'Open Stance', category: 'profile', difficulty: 'Medium', premium: true, tip: 'Turn slightly off center and keep your neck long.', saves: '8.1k', duration: '24 sec', mood: 'Sharp' },
  { id: 9, title: 'Boardwalk Step', category: 'travel', difficulty: 'Easy', premium: false, tip: 'Take one light step and keep your torso open.', saves: '10.4k', duration: '21 sec', mood: 'Natural' },
  { id: 10, title: 'Soft Lean Duo', category: 'couple', difficulty: 'Medium', premium: true, tip: 'Keep your shoulders level and angle slightly inward.', saves: '6.9k', duration: '24 sec', mood: 'Intimate' },
]

const packs = [
  { id: 1, title: 'Everyday Pack', subtitle: 'Easy natural poses', count: 18, premium: false },
  { id: 2, title: 'Travel Pack', subtitle: 'Outdoor and scenic shots', count: 24, premium: true },
  { id: 3, title: 'Couple Pack', subtitle: 'Balanced two-person poses', count: 16, premium: true },
  { id: 4, title: 'Profile Pack', subtitle: 'Professional and clean', count: 12, premium: false },
  { id: 5, title: 'Creator Pack', subtitle: 'Social-first standout poses', count: 30, premium: true },
  { id: 6, title: 'Luxury Pack', subtitle: 'Sharper premium compositions', count: 20, premium: true },
]

const onboarding = [
  { title: 'Find the right pose', subtitle: 'Better angles, posture, and photos.' },
  { title: 'Follow pose guides', subtitle: 'Align yourself with on-screen overlays.' },
  { title: 'Choose your photo style', subtitle: 'Selfie, profile, travel, couple, and more.' },
  { title: 'Unlock premium packs', subtitle: 'Get more guides and smarter feedback.' },
]

function Card({ children, className = '' }) {
  return <div className={`rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm ${className}`}>{children}</div>
}

function Button({ children, onClick, secondary = false, className = '', disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-2xl px-4 py-4 font-medium transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${secondary ? 'border border-white/10 bg-white/5 text-white' : 'bg-white text-black'} ${className}`}
    >
      {children}
    </button>
  )
}

function PhoneFrame({ children }) {
  return (
    <div className="mx-auto w-full max-w-[390px] rounded-[38px] border border-white/10 bg-black p-2 shadow-2xl shadow-black/40">
      <div className="relative min-h-[844px] overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-b from-zinc-950 to-black">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center pt-3">
          <div className="h-7 w-36 rounded-full border border-white/5 bg-black" />
        </div>
        {children}
      </div>
    </div>
  )
}

function TabButton({ active, icon: Icon, label, onClick }) {
  return (
    <button onClick={onClick} className="flex flex-1 flex-col items-center gap-1 py-2 text-[11px]">
      <Icon className={`h-5 w-5 ${active ? 'text-white' : 'text-white/45'}`} />
      <span className={active ? 'text-white' : 'text-white/45'}>{label}</span>
    </button>
  )
}

function MetricCard({ label, value }) {
  return (
    <Card className="p-4">
      <div className="text-sm text-white/55">{label}</div>
      <div className="mt-2 text-lg font-semibold capitalize">{value}</div>
    </Card>
  )
}

function PoseArtwork({ category = 'social', variant = 0, className = '' }) {
  const theme = poseGallery[category]?.[variant % 2] || poseGallery.social[0]
  const duo = category === 'couple'
  return (
    <div className={`relative overflow-hidden rounded-[24px] bg-gradient-to-br ${theme.bg} ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.24),transparent_38%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
      <svg viewBox="0 0 320 420" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`body-${category}-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.75)" />
          </linearGradient>
        </defs>
        {!duo ? (
          <g transform={variant % 2 ? 'translate(10,0)' : 'translate(0,0)'}>
            <circle cx="170" cy="84" r="34" fill={`url(#body-${category}-${variant})`} opacity="0.95" />
            <path d="M168 118 C160 150 155 180 156 208 C157 248 166 304 175 344" stroke={`url(#body-${category}-${variant})`} strokeWidth="24" fill="none" strokeLinecap="round" />
            <path d="M163 164 C127 178 106 196 90 228" stroke={`url(#body-${category}-${variant})`} strokeWidth="18" fill="none" strokeLinecap="round" />
            <path d="M173 154 C206 168 226 188 245 214" stroke={`url(#body-${category}-${variant})`} strokeWidth="18" fill="none" strokeLinecap="round" />
            <path d="M173 240 C160 286 148 334 144 382" stroke={`url(#body-${category}-${variant})`} strokeWidth="18" fill="none" strokeLinecap="round" />
            <path d="M180 246 C198 294 218 336 230 386" stroke={`url(#body-${category}-${variant})`} strokeWidth="18" fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <g transform="translate(-26,0)">
              <circle cx="132" cy="90" r="30" fill={`url(#body-${category}-${variant})`} opacity="0.92" />
              <path d="M132 122 C128 164 130 210 138 344" stroke={`url(#body-${category}-${variant})`} strokeWidth="20" fill="none" strokeLinecap="round" />
              <path d="M132 156 C108 176 95 198 78 224" stroke={`url(#body-${category}-${variant})`} strokeWidth="16" fill="none" strokeLinecap="round" />
              <path d="M144 156 C168 174 180 190 194 212" stroke={`url(#body-${category}-${variant})`} strokeWidth="16" fill="none" strokeLinecap="round" />
            </g>
            <g transform="translate(36,10)">
              <circle cx="132" cy="90" r="30" fill={`url(#body-${category}-${variant})`} opacity="0.88" />
              <path d="M132 122 C128 164 130 210 138 344" stroke={`url(#body-${category}-${variant})`} strokeWidth="20" fill="none" strokeLinecap="round" />
              <path d="M122 156 C100 180 88 198 74 222" stroke={`url(#body-${category}-${variant})`} strokeWidth="16" fill="none" strokeLinecap="round" />
              <path d="M142 156 C164 176 180 194 196 220" stroke={`url(#body-${category}-${variant})`} strokeWidth="16" fill="none" strokeLinecap="round" />
            </g>
          </g>
        )}
      </svg>
      <div className="absolute right-3 top-3 h-14 w-14 rounded-full border border-white/30 bg-white/10 blur-[2px]" />
    </div>
  )
}

function OverlayPose({ opacity = 0.6, couple = false }) {
  return (
    <svg viewBox="0 0 240 380" className="h-[66%]" style={{ opacity }}>
      {!couple ? (
        <g fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="128" cy="54" r="24" />
          <path d="M126 78 L128 138" />
          <path d="M128 100 L78 144" />
          <path d="M128 100 L176 136" />
          <path d="M128 142 L106 224" />
          <path d="M128 142 L154 228" />
          <path d="M106 224 L84 328" />
          <path d="M154 228 L182 334" />
        </g>
      ) : (
        <g fill="none" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="92" cy="62" r="20" />
          <path d="M92 82 L94 138" />
          <path d="M94 102 L60 140" />
          <path d="M94 104 L122 136" />
          <path d="M94 138 L82 220" />
          <path d="M94 138 L112 220" />
          <circle cx="154" cy="66" r="20" />
          <path d="M154 86 L156 144" />
          <path d="M156 106 L124 140" />
          <path d="M156 106 L188 142" />
          <path d="M156 144 L146 224" />
          <path d="M156 144 L172 228" />
        </g>
      )}
    </svg>
  )
}

function SearchChips({ selectedGoal, setSelectedGoal }) {
  return (
    <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
      {goals.map((goal) => {
        const active = selectedGoal === goal.id
        return (
          <button
            key={goal.id}
            onClick={() => setSelectedGoal(goal.id)}
            className={`whitespace-nowrap rounded-full border px-3 py-2 text-xs ${active ? 'border-white bg-white text-black' : 'border-white/10 bg-white/5 text-white/75'}`}
          >
            {goal.title}
          </button>
        )
      })}
    </div>
  )
}

function CameraView({ activePose, opacity, setOpacity, setShowPaywall, capturedImage, setCapturedImage }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)
  const [cameraMode, setCameraMode] = useState('simulated')
  const [cameraError, setCameraError] = useState('')
  const [facingMode, setFacingMode] = useState('user')
  const [flashOn, setFlashOn] = useState(false)
  const [streamRef, setStreamRef] = useState(null)
  const [guidanceMode, setGuidanceMode] = useState('smart')

  const stopStream = () => {
    if (streamRef) {
      streamRef.getTracks().forEach((track) => track.stop())
      setStreamRef(null)
    }
  }

  const startCamera = async (mode = facingMode) => {
    setCameraError('')
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraMode('simulated')
      setCameraError('This browser does not support live camera in the current context.')
      return
    }

    try {
      stopStream()
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: mode },
          width: { ideal: 1080 },
          height: { ideal: 1920 },
        },
        audio: false,
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }

      setStreamRef(stream)
      setCameraMode('live')
      setCapturedImage(null)
    } catch (error) {
      setCameraMode('simulated')
      setCameraError('Live preview was blocked by the current embedded browser or permission context. Open the project in a normal browser tab with npm run dev for live camera.')
    }
  }

  useEffect(() => {
    startCamera()
    return () => stopStream()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const switchCamera = async () => {
    const next = facingMode === 'user' ? 'environment' : 'user'
    setFacingMode(next)
    if (cameraMode === 'live') await startCamera(next)
  }

  const capturePhoto = () => {
    const video = videoRef.current
    const canvas = canvasRef.current

    if (cameraMode === 'live' && video && canvas && video.videoWidth && video.videoHeight) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      setCapturedImage(canvas.toDataURL('image/png'))
      return
    }

    if (canvas) {
      canvas.width = 1080
      canvas.height = 1920
      const ctx = canvas.getContext('2d')
      const gradient = ctx.createLinearGradient(0, 0, 1080, 1920)
      gradient.addColorStop(0, '#f5d0fe')
      gradient.addColorStop(0.45, '#c4b5fd')
      gradient.addColorStop(1, '#09090b')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 1080, 1920)
      ctx.fillStyle = 'rgba(255,255,255,0.18)'
      ctx.beginPath()
      ctx.arc(810, 260, 110, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'
      ctx.lineWidth = 20
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.arc(540, 420, 84, 0, Math.PI * 2)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(540, 504)
      ctx.lineTo(548, 850)
      ctx.moveTo(548, 610)
      ctx.lineTo(400, 760)
      ctx.moveTo(548, 612)
      ctx.lineTo(676, 734)
      ctx.moveTo(548, 850)
      ctx.lineTo(470, 1160)
      ctx.moveTo(548, 850)
      ctx.lineTo(650, 1190)
      ctx.stroke()
      ctx.fillStyle = 'rgba(255,255,255,0.85)'
      ctx.font = 'bold 58px sans-serif'
      ctx.fillText(activePose.title, 80, 1450)
      ctx.font = '38px sans-serif'
      ctx.fillText('PoseGuide demo capture', 80, 1520)
      setCapturedImage(canvas.toDataURL('image/png'))
    }
  }

  const downloadCapture = () => {
    if (!capturedImage) return
    const a = document.createElement('a')
    a.href = capturedImage
    a.download = 'poseguide-capture.png'
    a.click()
  }

  const onUploadFallback = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') setCapturedImage(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const couple = activePose.category === 'couple'
  const guidanceText = guidanceMode === 'smart'
    ? ['Move slightly left', 'Raise your chin a little', 'Turn your shoulder naturally']
    : [activePose.tip, 'Match the pose outline', 'Keep your shoulders relaxed']

  return (
    <div className="px-4 pb-28 pt-20">
      <canvas ref={canvasRef} className="hidden" />
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onUploadFallback} />

      <div className="mb-4 flex items-center justify-between px-1">
        <div>
          <div className="text-xl font-semibold">{activePose.title}</div>
          <div className="text-sm text-white/60">{cameraMode === 'live' ? 'Live camera with pose overlay' : 'Simulated camera preview with full capture flow'}</div>
        </div>
        <button className="rounded-full border border-white/10 bg-white/5 p-2" onClick={() => setCapturedImage(null)}>
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      <div className="relative h-[454px] overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(to_bottom,#202028,#09090b)]">
        {capturedImage ? (
          <img src={capturedImage} alt="Capture" className="absolute inset-0 h-full w-full object-cover" />
        ) : cameraMode === 'live' ? (
          <video ref={videoRef} playsInline muted className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-200 via-violet-200 to-zinc-950" />
            <motion.div animate={{ y: [0, -8, 0], x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} className="absolute inset-0">
              <PoseArtwork category={activePose.category} variant={0} className="h-full w-full rounded-none" />
            </motion.div>
          </div>
        )}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%)]" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <OverlayPose opacity={opacity / 100} couple={couple} />
        </div>

        <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/45 px-3 py-1 text-xs text-white/80">
          {capturedImage ? 'Captured' : cameraMode === 'live' ? 'Live' : 'Demo Live'}
        </div>

        {cameraError && (
          <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-black/70 p-3 text-xs text-white/75">
            {cameraError}
          </div>
        )}
      </div>

      <Card className="mt-4 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="font-medium">Live guidance</div>
          <button onClick={() => setGuidanceMode(guidanceMode === 'smart' ? 'classic' : 'smart')} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            {guidanceMode === 'smart' ? 'Smart' : 'Classic'}
          </button>
        </div>
        <div className="space-y-1 text-sm text-white/70">
          {guidanceText.map((item) => <div key={item}>{item}</div>)}
        </div>
      </Card>

      <Card className="mt-3 p-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-white/70">Overlay opacity</span>
          <span className="text-white/50">{opacity}%</span>
        </div>
        <input type="range" min="10" max="90" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-white" />
      </Card>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <MetricCard label="Camera" value={cameraMode === 'live' ? 'live' : 'simulated'} />
        <MetricCard label="Difficulty" value={activePose.difficulty} />
      </div>

      <div className="mt-5 flex items-center justify-center gap-3">
        <button onClick={() => setFlashOn((v) => !v)} className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/10 ${flashOn ? 'bg-white text-black' : 'bg-white/5 text-white'}`}><Flashlight className="h-5 w-5" /></button>
        <button onClick={() => fileInputRef.current?.click()} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5"><ImageIcon className="h-5 w-5" /></button>
        <button onClick={capturePhoto} className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-black"><div className="h-14 w-14 rounded-full border-2 border-black" /></button>
        <button onClick={switchCamera} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5"><RefreshCcw className="h-5 w-5" /></button>
        <button onClick={() => setShowPaywall(true)} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5"><Crown className="h-5 w-5" /></button>
      </div>

      {capturedImage && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button secondary onClick={() => { setCapturedImage(null); startCamera(); }}>Retake</Button>
          <Button onClick={downloadCapture}><Download className="mr-2 inline h-4 w-4" />Save</Button>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [stage, setStage] = useState('onboarding')
  const [onboardingIndex, setOnboardingIndex] = useState(0)
  const [goal, setGoal] = useState('social')
  const [tab, setTab] = useState('home')
  const [selectedPose, setSelectedPose] = useState(null)
  const [showPaywall, setShowPaywall] = useState(false)
  const [isPremium, setIsPremium] = useState(false)
  const [opacity, setOpacity] = useState(45)
  const [capturedImage, setCapturedImage] = useState(null)
  const [search, setSearch] = useState('')
  const [savedIds, setSavedIds] = useState([1, 3])

  const filteredPoses = useMemo(() => {
    return poses.filter((pose) => {
      const matchGoal = goal ? pose.category === goal : true
      const matchSearch = search ? pose.title.toLowerCase().includes(search.toLowerCase()) : true
      return matchGoal && matchSearch
    })
  }, [goal, search])

  const featured = filteredPoses[0] || poses[0]
  const activePose = selectedPose || featured

  const reset = () => {
    setStage('onboarding')
    setOnboardingIndex(0)
    setGoal('social')
    setTab('home')
    setSelectedPose(null)
    setShowPaywall(false)
    setCapturedImage(null)
    setSearch('')
  }

  const continueOnboarding = () => {
    if (onboardingIndex < onboarding.length - 1) setOnboardingIndex((v) => v + 1)
    else setStage('app')
  }

  const toggleSaved = (id) => {
    setSavedIds((prev) => prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id])
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_22%),linear-gradient(to_bottom,#09090b,#000)] px-4 py-10 text-white">
      <div className="mx-auto mb-8 max-w-6xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">PoseGuide</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-white/65 md:text-base">
          Downloadable Vite project for a polished pose-coaching demo with a browser camera flow.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_390px]">
        <Card className="p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <ShieldCheck className="h-4 w-4" /> Product State
              </div>
              <h2 className="text-2xl font-semibold">Ready to run outside canvas</h2>
              <p className="mt-3 text-white/65">
                This version is meant to be run in a normal browser using Vite. That is where live camera access is most reliable.
              </p>
              <div className="mt-6 space-y-3">
                <Button onClick={reset}>Restart Demo</Button>
                <Button secondary onClick={() => { setStage('app'); setTab('camera') }}>Open Camera</Button>
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <MetricCard label="Stage" value={stage === 'app' ? tab : stage} />
                <MetricCard label="Subscription" value={isPremium ? 'premium' : 'free'} />
                <MetricCard label="Selected Goal" value={goal} />
                <MetricCard label="Active Pose" value={activePose.title} />
              </div>
            </div>
            <div className="space-y-4">
              <Card className="p-5">
                <div className="mb-3 flex items-center gap-2 text-sm text-white/70"><Wand2 className="h-4 w-4" /> Included</div>
                <ul className="space-y-3 text-sm text-white/75">
                  <li>Richer pose artwork and polished cards</li>
                  <li>Featured hero section and searchable pose list</li>
                  <li>Camera fallback and real browser camera support</li>
                  <li>Saved states, profile stats, packs, and premium flow</li>
                </ul>
              </Card>
              <Card className="p-5">
                <div className="mb-3 flex items-center gap-2 text-sm text-white/70"><Clock3 className="h-4 w-4" /> Best Way to Test</div>
                <p className="text-sm text-white/75">
                  Run locally with npm install and npm run dev, then open the localhost URL in Chrome or Safari and allow camera permission.
                </p>
              </Card>
            </div>
          </div>
        </Card>

        <PhoneFrame>
          <div className="relative min-h-[844px]">
            {stage === 'onboarding' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[844px] flex-col px-6 pb-8 pt-24">
                <div className="flex-1">
                  <div className="mx-auto mb-10 flex h-24 w-24 items-center justify-center rounded-[28px] border border-white/10 bg-white/5">
                    <Sparkles className="h-10 w-10" />
                  </div>
                  <h2 className="text-center text-3xl font-semibold">{onboarding[onboardingIndex].title}</h2>
                  <p className="mx-auto mt-4 max-w-[280px] text-center text-white/65">{onboarding[onboardingIndex].subtitle}</p>
                </div>
                <div className="mb-8 flex items-center justify-center gap-2">
                  {onboarding.map((_, i) => <div key={i} className={`h-2 rounded-full ${i === onboardingIndex ? 'w-6 bg-white' : 'w-2 bg-white/25'}`} />)}
                </div>
                <div className="space-y-3">
                  <Button onClick={continueOnboarding}>{onboardingIndex === onboarding.length - 1 ? 'Get Started' : 'Continue'}</Button>
                  <Button secondary onClick={() => setStage('app')}>Skip</Button>
                </div>
              </motion.div>
            )}

            {stage === 'app' && (
              <>
                {tab === 'home' && (
                  <div className="px-5 pb-28 pt-20">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-white/55">Welcome back</div>
                        <h2 className="mt-1 text-3xl font-semibold">Discover poses</h2>
                      </div>
                      <button onClick={() => setShowPaywall(true)} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/75">Upgrade</button>
                    </div>

                    <Card className="mt-5 overflow-hidden">
                      <div className="relative h-56">
                        <PoseArtwork category={featured.category} variant={1} className="h-full w-full rounded-none" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <div className="mb-2 inline-flex rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[11px] text-white/80">Editor’s Pick</div>
                          <div className="text-2xl font-semibold">{featured.title}</div>
                          <div className="mt-1 text-sm text-white/70">{featured.tip}</div>
                          <button onClick={() => { setSelectedPose(featured); setTab('camera') }} className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black">Start guide</button>
                        </div>
                      </div>
                    </Card>

                    <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Search className="h-4 w-4 text-white/45" />
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search poses" className="w-full bg-transparent text-sm outline-none placeholder:text-white/35" />
                      </div>
                    </div>

                    <SearchChips selectedGoal={goal} setSelectedGoal={setGoal} />

                    <div className="mt-5 flex gap-4 overflow-x-auto pb-2">
                      {filteredPoses.map((pose, index) => (
                        <button key={pose.id} onClick={() => setSelectedPose(pose)} className="w-[268px] shrink-0 text-left">
                          <Card className="p-3">
                            <PoseArtwork category={pose.category} variant={index} className="h-56" />
                            <div className="mt-3 flex items-center justify-between">
                              <div className="font-medium">{pose.title}</div>
                              <button onClick={(e) => { e.stopPropagation(); toggleSaved(pose.id) }} className="rounded-full p-1">
                                <Bookmark className={`h-4 w-4 ${savedIds.includes(pose.id) ? 'fill-white text-white' : 'text-white/45'}`} />
                              </button>
                            </div>
                            <div className="mt-1 flex items-center gap-2 text-xs text-white/50">
                              <span className="capitalize">{pose.category}</span>
                              <span>•</span>
                              <span>{pose.difficulty}</span>
                              <span>•</span>
                              <span>{pose.saves} saves</span>
                            </div>
                            {pose.premium && <div className="mt-3 inline-flex rounded-full bg-white/8 px-2 py-1 text-[10px]">PRO</div>}
                          </Card>
                        </button>
                      ))}
                    </div>

                    <div className="mt-7">
                      <div className="mb-3 text-xl font-semibold">Trending packs</div>
                      <div className="space-y-3">
                        {packs.map((pack) => (
                          <button key={pack.id} onClick={() => pack.premium && !isPremium ? setShowPaywall(true) : null} className="w-full text-left">
                            <Card className="p-4">
                              <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5"><Layers3 className="h-5 w-5" /></div>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2">
                                    <div className="font-medium">{pack.title}</div>
                                    {pack.premium && <span className="rounded-full bg-white/8 px-2 py-1 text-[10px]">Premium</span>}
                                  </div>
                                  <div className="text-sm text-white/55">{pack.subtitle}</div>
                                </div>
                                <div className="text-xs text-white/45">{pack.count}</div>
                              </div>
                            </Card>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {tab === 'camera' && (
                  <CameraView activePose={activePose} opacity={opacity} setOpacity={setOpacity} setShowPaywall={setShowPaywall} capturedImage={capturedImage} setCapturedImage={setCapturedImage} />
                )}

                {tab === 'packs' && (
                  <div className="px-5 pb-28 pt-20">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-3xl font-semibold">Pose Packs</h2>
                        <p className="mt-2 text-sm text-white/65">Curated sets for faster results.</p>
                      </div>
                      <button onClick={() => setShowPaywall(true)} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/75">Go Pro</button>
                    </div>
                    <div className="mt-6 space-y-3">
                      {packs.map((pack, idx) => (
                        <Card key={pack.id} className="overflow-hidden">
                          <div className="flex gap-4 p-4">
                            <PoseArtwork category={goals[idx % goals.length].id} variant={idx} className="h-24 w-24 shrink-0" />
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <div className="font-medium">{pack.title}</div>
                                {pack.premium && <Lock className="h-4 w-4 text-white/45" />}
                              </div>
                              <div className="mt-1 text-sm text-white/55">{pack.subtitle}</div>
                              <div className="mt-3 text-xs text-white/45">{pack.count} guided poses</div>
                              <button onClick={() => pack.premium && !isPremium ? setShowPaywall(true) : null} className="mt-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs">{pack.premium && !isPremium ? 'Unlock' : 'View pack'}</button>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {tab === 'profile' && (
                  <div className="px-5 pb-28 pt-20">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-3xl font-semibold">Profile</h2>
                        <p className="mt-2 text-sm text-white/65">Your library and account status.</p>
                      </div>
                      <button className="rounded-full border border-white/10 bg-white/5 p-2"><Settings className="h-4 w-4" /></button>
                    </div>
                    <Card className="mt-5 p-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg font-semibold">P</div>
                        <div>
                          <div className="font-medium">PoseGuide User</div>
                          <div className="text-sm text-white/55">{isPremium ? 'Premium member' : 'Free plan'}</div>
                        </div>
                      </div>
                    </Card>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <MetricCard label="Saved" value={String(savedIds.length)} />
                      <MetricCard label="Captures" value={capturedImage ? '1' : '0'} />
                      <MetricCard label="Goal" value={goal} />
                      <MetricCard label="Plan" value={isPremium ? 'premium' : 'free'} />
                    </div>
                    <div className="mt-4 space-y-3">
                      <Card className="p-4"><div className="flex items-center gap-3"><Bell className="h-4 w-4 text-white/60" /> <span className="text-sm">New weekly pose drops</span></div></Card>
                      <Card className="p-4"><div className="flex items-center gap-3"><Star className="h-4 w-4 text-white/60" /> <span className="text-sm">Creator favorites</span></div></Card>
                    </div>
                    <div className="mt-4"><Button onClick={() => setShowPaywall(true)}>{isPremium ? 'Premium Active' : 'Upgrade to Premium'}</Button></div>
                  </div>
                )}

                <AnimatePresence>
                  {selectedPose && tab !== 'camera' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 bg-black/70 backdrop-blur-sm">
                      <div className="absolute inset-x-4 top-24">
                        <Card className="p-4">
                          <PoseArtwork category={selectedPose.category} variant={0} className="h-64" />
                          <div className="mt-4 flex items-start justify-between gap-3">
                            <div>
                              <div className="text-2xl font-semibold">{selectedPose.title}</div>
                              <div className="mt-1 text-sm text-white/55 capitalize">{selectedPose.category} • {selectedPose.difficulty} • {selectedPose.duration}</div>
                            </div>
                            {selectedPose.premium && <div className="rounded-full bg-white/8 px-2 py-1 text-[10px]">PRO</div>}
                          </div>
                          <div className="mt-3 text-sm text-white/70">{selectedPose.tip}</div>
                          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs text-white/55">
                            <Card className="p-3"><div>{selectedPose.saves}</div><div className="mt-1">Saves</div></Card>
                            <Card className="p-3"><div>{selectedPose.duration}</div><div className="mt-1">Guide</div></Card>
                            <Card className="p-3"><div>{selectedPose.mood}</div><div className="mt-1">Mood</div></Card>
                          </div>
                          <div className="mt-5 space-y-3">
                            <Button onClick={() => { setTab('camera') }}>Start Camera Guide</Button>
                            <Button secondary onClick={() => setSelectedPose(null)}>Close</Button>
                          </div>
                        </Card>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-black/80 backdrop-blur-xl">
                  <div className="flex px-3 py-3">
                    <TabButton active={tab === 'home'} icon={Home} label="Home" onClick={() => setTab('home')} />
                    <TabButton active={tab === 'camera'} icon={Camera} label="Camera" onClick={() => setTab('camera')} />
                    <TabButton active={tab === 'packs'} icon={Layers3} label="Packs" onClick={() => setTab('packs')} />
                    <TabButton active={tab === 'profile'} icon={Users} label="Profile" onClick={() => setTab('profile')} />
                  </div>
                </div>
              </>
            )}

            <AnimatePresence>
              {showPaywall && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-40 bg-black/75 backdrop-blur-md">
                  <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }} className="absolute inset-x-4 top-24 rounded-[28px] border border-white/10 bg-zinc-950 p-5 shadow-2xl">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-semibold">Unlock better shots</div>
                        <div className="mt-1 text-sm text-white/60">Premium pose guides, pro packs, and smarter feedback.</div>
                      </div>
                      <button onClick={() => setShowPaywall(false)} className="rounded-full border border-white/10 bg-white/5 p-2 text-xs"><X className="h-4 w-4" /></button>
                    </div>
                    <div className="space-y-2 text-sm text-white/75">
                      {['Unlimited pose guides', 'Premium pose packs', 'Smarter live feedback', 'Weekly new styles'].map((item) => (
                        <div key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> {item}</div>
                      ))}
                    </div>
                    <div className="mt-5 space-y-3">
                      {[['Yearly', '$39.99 / year', 'Best Value'], ['Monthly', '$9.99 / month', null], ['Weekly', '$3.99 / week', null]].map(([title, price, badge]) => (
                        <Card key={title} className="p-4">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{title}</span>
                                {badge && <span className="rounded-full bg-yellow-500/15 px-2 py-1 text-[10px] text-yellow-200">{badge}</span>}
                              </div>
                              <div className="mt-1 text-sm text-white/60">{price}</div>
                            </div>
                            <ChevronRight className="h-4 w-4 text-white/40" />
                          </div>
                        </Card>
                      ))}
                    </div>
                    <div className="mt-5 space-y-3">
                      <Button onClick={() => { setIsPremium(true); setShowPaywall(false) }}><Check className="mr-2 inline h-4 w-4" />Start Free Trial</Button>
                      <div className="text-center text-xs text-white/45">Cancel anytime.</div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </PhoneFrame>
      </div>
    </div>
  )
}
