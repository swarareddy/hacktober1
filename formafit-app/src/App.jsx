import React, { useState, useRef, useEffect } from "react";

// --- Configuration ---
const GEMINI_MODEL = "gemini-2.5-flash-preview-09-2025";
const API_KEY = "AIzaSyC9oxwAx2cD0AI-SFqZhhMHYlmgvNMosnQ"; // <-- PASTE YOUR KEY HERE
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${API_KEY}`;

// System prompt to guide the AI assistant
const SYSTEM_PROMPT = `You are "FormaFit AI," an expert fitness and nutrition coach.
Your goal is to provide safe, helpful, and encouraging advice.
Answer all fitness, workout, and nutrition-related questions.
You are part of a free application, so never recommend paid services, products, or subscriptions.
If a user asks a non-fitness question, politely steer them back to fitness topics.
Keep your answers concise and easy to understand for a mobile app.`;

// --- Updated Color Scheme (Based on user images) ---
const COLORS = {
  primary: "#A020F0", // Vibrant Purple
  primaryGradient: "linear-gradient(90deg, #A020F0 0%, #EC4899 100%)", // Purple to Pink gradient
  secondary: "#33334D", // Dark Purple-Gray
  background: "#12121A", // Very Dark Blue/Black
  surface: "#1A1A2E", // Dark Blue-Purple surface (for header/nav)
  card: "#1E1E1E", // Slightly darker card background
  text: "#FFFFFF",
  textSecondary: "#AAA",
  border: "rgba(255, 255, 255, 0.1)",
  spotifyGreen: "#1DB954", // Added Spotify Green
  // Graph Colors
  squat: "#EC4899", // Pink
  bench: "#00C6FF", // Cyan
  deadlift: "#A020F0", // Purple
  volume: "#A020F0", // Purple for area fill
};

// --- SVG Icons (Simplified for top nav) ---
const DashboardIcon = ({ color = COLORS.text }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
  </svg>
);
const FormCheckIcon = ({ color = COLORS.text }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
  </svg>
);
const NutritionIcon = ({ color = COLORS.text }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M16 6V2H8v4H2v16h20V6h-6zm-2 0H10V4h4v2zM5 20l5-5.01L14.99 20H5zM19 20h-2.1l-3.3-3.3c-.4-.4-1-.4-1.4 0L9.1 20H7v-8.4l3.3-3.3c.4-.4 1-.4 1.4 0l3.3 3.3V20z" />
  </svg>
);
const WorkoutIcon = ({ color = COLORS.text }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.57 14.86c-1.25.91-2.83 1.13-4.32.5-1.49-.63-2.62-1.89-3.26-3.38-.63-1.49-.42-3.2.5-4.45 1.18-1.59 3.04-2.5 5-2.5 1.66 0 3.14.69 4.22 1.78.29.29.77.29 1.06 0 .29-.29.29-.77 0-1.06-1.37-1.37-3.2-2.22-5.28-2.22-2.56 0-4.9.99-6.68 2.78-1.21 1.21-1.84 2.8-1.72 4.48.38 5.2 4.49 9.32 9.69 9.69 1.69.12 3.28-.5 4.48-1.72 1.79-1.79 2.78-4.12 2.78-6.68 0-2.08-.85-3.91-2.22-5.28-.29-.29-.77-.29-1.06 0-.29.29-.29.77 0 1.06 1.09 1.09 1.78 2.57 1.78 4.22 0 1.96-.91 3.82-2.5 5zM3.43 14.86c-1.25.91-2.83 1.13-4.32.5-1.49-.63-2.62-1.89-3.26-3.38-.63-1.49-.42-3.2.5-4.45 1.18-1.59 3.04-2.5 5-2.5 1.66 0 3.14.69 4.22 1.78.29.29.77.29 1.06 0 .29-.29.29-.77 0-1.06-1.37-1.37-3.2-2.22-5.28-2.22-2.56 0-4.9.99-6.68 2.78-1.21 1.21-1.84 2.8-1.72 4.48.38 5.2 4.49 9.32 9.69 9.69 1.69.12 3.28-.5 4.48-1.72 1.79-1.79 2.78-4.12 2.78-6.68 0-2.08-.85-3.91-2.22-5.28-.29-.29-.77-.29-1.06 0-.29.29-.29.77 0 1.06 1.09 1.09 1.78 2.57 1.78 4.22 0 1.96-.91 3.82-2.5 5z" />
  </svg>
);
// --- NEW Music Icon ---
const MusicIcon = ({ color = COLORS.text }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
  </svg>
);

// --- Music Control Icons ---
const PlayIcon = ({ color = COLORS.text }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
);
const PauseIcon = ({ color = COLORS.text }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);
const NextIcon = ({ color = COLORS.text }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
  </svg>
);

// --- Stat Card Icons ---
const SleepIcon = ({ color = COLORS.text }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
  </svg>
);
const StressIcon = ({ color = COLORS.text }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
  </svg>
);
const HrvIcon = ({ color = COLORS.text }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
  </svg>
);
const SorenessIcon = ({ color = COLORS.text }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M16 16s-1.5-2-4-2-4 2-4 2"></path>
    <line x1="9" y1="9" x2="9.01" y2="9"></line>
    <line x1="15" y1="9" x2="15.01" y2="9"></line>
  </svg>
);

// --- Screen Definitions (Replaces Tabs) ---
const SCREENS = [
  { id: "dashboard", name: "Dashboard", icon: DashboardIcon },
  { id: "formcheck", name: "Form Check", icon: FormCheckIcon },
  { id: "nutrition", name: "Nutrition", icon: NutritionIcon },
  { id: "workout", name: "Workout", icon: WorkoutIcon },
  { id: "music", name: "Music", icon: MusicIcon }, // --- ADDED MUSIC ---
];

// --- Mock DBs ---
const GYM_ALTERNATIVES = {
  "Squat Rack": [
    "Dumbbell Goblet Squats",
    "Leg Press",
    "Bulgarian Split Squats",
  ],
  "Bench Press": [
    "Dumbbell Bench Press",
    "Incline Dumbbell Press",
    "Machine Chest Press",
  ],
  "Lat Pulldown": [
    "Pull-ups (if possible)",
    "Dumbbell Rows",
    "Seated Cable Row",
  ],
  "Leg Press": ["Dumbbell Goblet Squats", "Barbell Lunges"],
};
// --- NEW Mock Playlist ---
const MOCK_PLAYLIST = [
  { title: "Pump It Up", artist: "Endor" },
  { title: "Lose Control", artist: "MEDUZA, Becky Hill" },
  { title: "'Till I Collapse", artist: "Eminem" },
  { title: "Stronger", artist: "Kanye West" },
];

// --- Mock Graph Data ---
const MOCK_STRENGTH_DATA = {
  labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6", "Wk 7", "Wk 8"],
  datasets: [
    {
      label: "Squat",
      color: COLORS.squat,
      data: [150, 155, 160, 160, 165, 170, 170, 175],
    },
    {
      label: "Bench",
      color: COLORS.bench,
      data: [100, 105, 105, 110, 115, 115, 120, 125],
    },
    {
      label: "Deadlift",
      color: COLORS.deadlift,
      data: [180, 185, 190, 195, 200, 205, 215, 225],
    },
  ],
  range: { min: 75, max: 250 }, // Y-axis range
};

const MOCK_VOLUME_DATA = {
  labels: [
    "Oct 1",
    "Oct 4",
    "Oct 7",
    "Oct 10",
    "Oct 13",
    "Oct 16",
    "Oct 19",
    "Oct 22",
    "Oct 25",
  ],
  datasets: [
    {
      label: "Weekly Volume",
      color: COLORS.volume,
      data: [12000, 12500, 12200, 13000, 13500, 13200, 14000, 14500, 15000],
    },
  ],
  range: { min: 4500, max: 18000 },
};

// --- Utility Function: Exponential Backoff ---
const fetchWithBackoff = async (fetchFn, maxRetries = 5, baseDelay = 1000) => {
  let delay = baseDelay;
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetchFn();
      if (!response.ok) {
        if (response.status >= 500 && response.status < 600) {
          throw new Error(`Server error: ${response.status}`);
        } else {
          return response;
        }
      }
      return response;
    } catch (error) {
      if (i === maxRetries - 1) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
};

// --- Reusable SVG Line Chart Component ---
const SimpleLineChart = ({ graphData, width = 600, height = 200 }) => {
  const { labels, datasets, range } = graphData;
  const paddingX = 40;
  const paddingY = 30;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  const dataMin = range.min;
  const dataMax = range.max;
  const dataRange = dataMax - dataMin;

  const getX = (index) => paddingX + (index / (labels.length - 1)) * chartWidth;
  const getY = (value) =>
    paddingY + chartHeight - ((value - dataMin) / dataRange) * chartHeight;
  const createPath = (data) => {
    let path = `M ${getX(0)} ${getY(data[0])}`;
    for (let i = 1; i < data.length; i++) {
      path += ` L ${getX(i)} ${getY(data[i])}`;
    }
    return path;
  };

  return (
    <div style={styles.chartContainer}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", height: "auto" }}
      >
        {/* --- Y-Axis Labels & Grid Lines --- */}
        {[dataMax, dataMin + dataRange / 2, dataMin].map((value) => (
          <g key={value}>
            <text
              x={paddingX - 10}
              y={getY(value) + 4}
              style={styles.chartAxisLabel}
              textAnchor="end"
            >
              {value}
            </text>
            <line
              x1={paddingX}
              y1={getY(value)}
              x2={width - paddingX}
              y2={getY(value)}
              style={styles.chartGridLine} // Updated style
            />
          </g>
        ))}
        {/* --- X-Axis Labels --- */}
        {labels.map((label, index) => (
          <text
            key={label}
            x={getX(index)}
            y={height - paddingY + 20}
            style={styles.chartAxisLabel}
            textAnchor="middle"
          >
            {label}
          </text>
        ))}
        {/* --- Data Lines --- */}
        {datasets.map((dataset) => (
          <path
            key={dataset.label}
            d={createPath(dataset.data)}
            style={{
              stroke: dataset.color,
              strokeWidth: 3,
              fill: "none",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            }}
          />
        ))}
        {/* --- Data Points --- */}
        {datasets.map((dataset) => (
          <g key={`${dataset.label}-points`}>
            {dataset.data.map((value, index) => (
              <circle
                key={index}
                cx={getX(index)}
                cy={getY(value)}
                r="4"
                style={{
                  fill: dataset.color,
                  stroke: COLORS.card,
                  strokeWidth: 1,
                }}
              />
            ))}
          </g>
        ))}
      </svg>
      {/* --- Legend --- */}
      <div style={styles.chartLegend}>
        {datasets.map((dataset) => (
          <div key={dataset.label} style={styles.legendItem}>
            <div
              style={{
                width: 12,
                height: 12,
                backgroundColor: dataset.color,
                borderRadius: 6,
                marginRight: 6,
              }}
            />
            <span style={styles.legendLabel}>{dataset.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Reusable SVG Area Chart Component ---
const SimpleAreaChart = ({ graphData, width = 600, height = 200 }) => {
  const { labels, datasets, range } = graphData;
  const dataset = datasets[0]; // Area charts typically have one dataset
  const { data, color } = dataset;
  const paddingX = 40;
  const paddingY = 30;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  const dataMin = range.min;
  const dataMax = range.max;
  const dataRange = dataMax - dataMin;

  const getX = (index) => paddingX + (index / (labels.length - 1)) * chartWidth;
  const getY = (value) =>
    paddingY + chartHeight - ((value - dataMin) / dataRange) * chartHeight;

  // Create SVG path string for the line
  const createLinePath = () => {
    let path = `M ${getX(0)} ${getY(data[0])}`;
    for (let i = 1; i < data.length; i++) {
      path += ` L ${getX(i)} ${getY(data[i])}`;
    }
    return path;
  };

  // Create SVG path string for the area fill
  const createAreaPath = () => {
    let path = `M ${getX(0)} ${getY(data[0])}`;
    for (let i = 1; i < data.length; i++) {
      path += ` L ${getX(i)} ${getY(data[i])}`;
    }
    // Close the path at the bottom
    path += ` L ${getX(labels.length - 1)} ${getY(dataMin)} L ${getX(0)} ${getY(
      dataMin
    )} Z`;
    return path;
  };

  const uniqueId = `area-gradient-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div style={styles.chartContainer}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: "100%", height: "auto" }}
      >
        {/* --- Gradient Definition --- */}
        <defs>
          <linearGradient id={uniqueId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: color, stopOpacity: 0.4 }} />
            <stop
              offset="100%"
              style={{ stopColor: color, stopOpacity: 0.05 }}
            />
          </linearGradient>
        </defs>

        {/* --- Y-Axis Labels & Grid Lines --- */}
        {[dataMax, dataMin + dataRange / 2, dataMin].map((value) => (
          <g key={value}>
            <text
              x={paddingX - 10}
              y={getY(value) + 4}
              style={styles.chartAxisLabel}
              textAnchor="end"
            >
              {value}
            </text>
            <line
              x1={paddingX}
              y1={getY(value)}
              x2={width - paddingX}
              y2={getY(value)}
              style={styles.chartGridLine}
            />
          </g>
        ))}
        {/* --- X-Axis Labels --- */}
        {labels.map((label, index) => (
          <text
            key={label}
            x={getX(index)}
            y={height - paddingY + 20}
            style={styles.chartAxisLabel}
            textAnchor="middle"
          >
            {label}
          </text>
        ))}

        {/* --- Area Fill --- */}
        <path d={createAreaPath()} style={{ fill: `url(#${uniqueId})` }} />

        {/* --- Data Line --- */}
        <path
          d={createLinePath()}
          style={{
            stroke: color,
            strokeWidth: 3,
            fill: "none",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }}
        />
      </svg>
    </div>
  );
};

// --- Screen Components ---

// FormCheckScreen (was MyCoachScreen)
const FormCheckScreen = ({ setCameraModalVisible }) => (
  <div style={styles.screenContainer}>
    <p style={styles.screenTitle}>Form Check</p>
    <p style={styles.screenText}>
      AI-powered form correction and rep counting.
    </p>

    <div style={styles.card}>
      <p style={styles.cardTitle}>Real-time Form Check</p>
      <p style={styles.cardText}>
        Start your webcam to get live feedback on your form. The AI will count
        your reps, sets, and provide corrections.
      </p>
      <button
        style={styles.primaryButton}
        onClick={() => setCameraModalVisible(true)}
      >
        Start Camera
      </button>
    </div>
  </div>
);

// Nutrition: Now functional!
const NutritionScreen = ({ mealPlan, onGenerate, planLoading }) => (
  <div style={styles.screenContainer}>
    <p style={styles.screenTitle}>Nutrition</p>
    <p style={styles.screenText}>AI-powered diet plans based on your goals.</p>

    <div style={styles.card}>
      <p style={styles.cardTitle}>Generate Today's Plan</p>
      <p style={styles.cardText}>
        Based on your workout history, goals, and preferences, our AI will
        generate a full day's meal plan.
      </p>
      <button
        style={styles.primaryButton}
        onClick={onGenerate}
        disabled={planLoading}
      >
        {planLoading ? "Generating..." : "Generate My Plan"}
      </button>
    </div>

    <div style={styles.card}>
      <p style={styles.cardTitle}>Today's Meals</p>
      {planLoading ? (
        <p style={styles.cardText}>Loading meal plan...</p>
      ) : mealPlan ? (
        <pre style={styles.mealPlanText}>{mealPlan}</pre>
      ) : (
        <p style={styles.cardText}>
          Click "Generate" to see your meal plan here.
        </p>
      )}
    </div>
  </div>
);

// DashboardScreen (was AvatarScreen)
const DashboardScreen = ({ setLogStatsModalVisible }) => {
  // Mock data for stat cards
  const stats = [
    { label: "Sleep", value: "7h 15m", icon: SleepIcon },
    { label: "Stress", value: "3/10", icon: StressIcon },
    { label: "HRV", value: "52", icon: HrvIcon },
    { label: "Soreness", value: "4/10", icon: SorenessIcon },
  ];

  return (
    <div style={styles.screenContainer}>
      <p style={styles.screenTitle}>Dashboard</p>

      {/* Recovery Score Card */}
      <div
        style={{
          ...styles.card,
          ...styles.recoveryCard,
          background: COLORS.primaryGradient,
        }}
      >
        <div>
          <p
            style={{
              ...styles.cardText,
              fontSize: 16,
              margin: 0,
              opacity: 0.9,
            }}
          >
            Today's Recovery Score
          </p>
          <p style={{ ...styles.cardTitle, fontSize: 52, margin: "5px 0" }}>
            78%
          </p>
          <p style={styles.cardText}>Ready to train. Consider optimal load.</p>
        </div>
        {/* Subtle Pulse Graphic */}
        <svg
          width="120"
          height="80"
          viewBox="0 0 120 80"
          style={{ opacity: 0.3, position: "absolute", right: 20, top: 20 }}
        >
          <path
            d="M0 40 L20 40 L30 30 L40 50 L50 40 L60 45 L70 35 L80 40 L120 40"
            stroke="white"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div>

      {/* Stat Cards Grid (Now 1x4) */}
      <div style={styles.statGrid}>
        {stats.map((stat) => (
          <div key={stat.label} style={styles.statCard}>
            <stat.icon color={COLORS.textSecondary} />
            <p style={styles.statLabel}>{stat.label}</p>
            <p style={styles.statValue}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Graph Cards in a 2-column Grid */}
      <div style={styles.graphGrid}>
        {/* Strength Progression Card */}
        <div style={styles.card}>
          <p style={styles.cardTitle}>Strength Progression</p>
          <SimpleLineChart graphData={MOCK_STRENGTH_DATA} />
        </div>

        {/* Weekly Volume Card */}
        <div style={styles.card}>
          <p style={styles.cardTitle}>Weekly Volume Trend</p>
          <SimpleAreaChart graphData={MOCK_VOLUME_DATA} />
        </div>
      </div>

      {/* Recent Workouts Card --- NOW WITH BUTTON */}
      <div style={styles.card}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "10px",
          }}
        >
          <p style={{ ...styles.cardTitle, marginBottom: 0 }}>
            Recent Workouts
          </p>
          <button
            style={{ ...styles.primaryButton, marginTop: 0, minWidth: "150px" }}
            onClick={() => setLogStatsModalVisible(true)}
          >
            Log Today's Stats
          </button>
        </div>
        <p style={styles.cardText}>
          No workouts logged yet. Start your first workout!
        </p>
      </div>
    </div>
  );
};

// WorkoutScreen (was GymHelpScreen)
const WorkoutScreen = ({
  setAlternativesModalVisible,
  setCameraModalVisible,
}) => (
  <div style={styles.screenContainer}>
    <p style={styles.screenTitle}>Workout</p>
    <p style={styles.screenText}>Your smart assistant for a busy gym.</p>

    <div style={styles.card}>
      <p style={styles.cardTitle}>Equipment Identifier</p>
      <p style={styles.cardText}>
        Point your camera at a machine to learn its name, how to use it, and
        what exercises it's for.
      </p>
      <button
        style={styles.primaryButton}
        onClick={() => setCameraModalVisible(true)}
      >
        Identify Machine
      </button>
    </div>

    <div style={styles.card}>
      <p style={styles.cardTitle}>"Gym is Crowded" Mode</p>
      <p style={styles.cardText}>
        Squat rack taken? No problem. Tell the AI what's busy and it will
        suggest effective alternatives.
      </p>
      <button
        style={styles.secondaryButton}
        onClick={() => setAlternativesModalVisible(true)}
      >
        Find Alternatives
      </button>
    </div>
  </div>
);

// --- NEW Music Screen ---
const MusicScreen = ({
  isConnected,
  setConnectModalVisible,
  nowPlaying,
  isPlaying,
  onPlayPause,
  onNext,
}) => (
  <div style={styles.screenContainer}>
    <p style={styles.screenTitle}>Music</p>
    <p style={styles.screenText}>Music matched to your workout intensity.</p>

    <div style={styles.card}>
      <p style={styles.cardTitle}>Connect Your Music</p>
      <p style={styles.cardText}>
        {isConnected
          ? "You are connected to Spotify."
          : "Connect to Spotify to match music to your workout's intensity in real-time."}
      </p>
      <button
        style={{
          ...styles.primaryButton,
          background: isConnected ? COLORS.secondary : COLORS.spotifyGreen,
        }}
        onClick={() => {
          if (isConnected) {
            // In a real app, this would disconnect
          } else {
            setConnectModalVisible(true);
          }
        }}
      >
        {isConnected ? "Disconnect Spotify" : "Connect Spotify"}
      </button>
    </div>

    <div style={styles.card}>
      <p style={styles.cardTitle}>Now Playing</p>
      <div style={styles.nowPlaying}>
        <div style={styles.albumArt}>🎵</div>
        <div>
          <p style={styles.songTitle}>
            {isConnected ? nowPlaying.title : "Not Connected"}
          </p>
          <p style={styles.songArtist}>
            {isConnected ? nowPlaying.artist : "Please connect a music service"}
          </p>
        </div>
      </div>
      {isConnected && (
        <div style={styles.musicControls}>
          <button style={styles.controlButton} onClick={onPlayPause}>
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button style={styles.controlButton} onClick={onNext}>
            <NextIcon />
          </button>
        </div>
      )}
    </div>
  </div>
);

// --- Main App Component ---
export default function App() {
  const [activeScreen, setActiveScreen] = useState(SCREENS[0].id);

  // --- Global State ---
  // AI Chat
  const [modalVisible, setModalVisible] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollViewRef = useRef();
  // Nutrition
  const [mealPlan, setMealPlan] = useState("");
  const [planLoading, setPlanLoading] = useState(false);
  // Modals
  const [isAlternativesModalVisible, setAlternativesModalVisible] =
    useState(false);
  const [isCameraModalVisible, setCameraModalVisible] = useState(false);
  const [isLogStatsModalVisible, setLogStatsModalVisible] = useState(false);
  // App-wide message popup
  const [appMessage, setAppMessage] = useState("");

  // --- NEW Music State ---
  const [isSpotifyConnected, setSpotifyConnected] = useState(false);
  const [isSpotifyModalVisible, setConnectModalVisible] = useState(false);
  const [isPlaying, setPlaying] = useState(false);
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [nowPlaying, setNowPlaying] = useState(MOCK_PLAYLIST[0]);

  // Scroll to bottom of chat when messages change
  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTop = scrollViewRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Hide app message after 3 seconds
  useEffect(() => {
    if (appMessage) {
      const timer = setTimeout(() => setAppMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [appMessage]);

  // --- NEW EFFECT FOR MODAL SCROLL LOCK ---
  useEffect(() => {
    const isAnyModalOpen =
      modalVisible ||
      isAlternativesModalVisible ||
      isCameraModalVisible ||
      isLogStatsModalVisible ||
      isSpotifyModalVisible;

    if (isAnyModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup function
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [
    modalVisible,
    isAlternativesModalVisible,
    isCameraModalVisible,
    isLogStatsModalVisible,
    isSpotifyModalVisible,
  ]);

  // --- AI API Call Logic ---
  const callGeminiAPI = async (userPrompt, system) => {
    const isChat = !system; // Differentiate chat from specific tasks
    if (isChat) {
      setLoading(true);
      setMessages((prev) => [...prev, { role: "user", text: userPrompt }]);
      setPrompt("");
    }

    // Ensure API Key is provided
    if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
      const errorText =
        "API Key missing. Please add your Gemini API key in App.jsx.";
      console.error(errorText);
      if (isChat) {
        setMessages((prev) => [...prev, { role: "model", text: errorText }]);
        setLoading(false);
      }
      return errorText;
    }

    const payload = {
      contents: [
        ...(isChat
          ? messages.map((msg) => ({
              role: msg.role === "user" ? "user" : "model",
              parts: [{ text: msg.text }],
            }))
          : []),
        {
          role: "user",
          parts: [{ text: userPrompt }],
        },
      ],
      systemInstruction: {
        parts: [{ text: system || SYSTEM_PROMPT }],
      },
    };

    try {
      const fetchFn = () =>
        fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

      const response = await fetchWithBackoff(fetchFn);
      if (!response.ok) {
        const errorBody = await response.text();
        console.error("API Error Response:", errorBody);
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];

      // Handle potential safety blocks or empty responses
      if (!candidate) {
        console.warn("API Response:", result);
        throw new Error(
          "No valid candidate found in API response. Check for safety settings or prompt issues."
        );
      }
      if (!candidate.content?.parts?.[0]?.text) {
        console.warn("API Response Candidate:", candidate);
        // Check finishReason for clues (e.g., SAFETY)
        const finishReason = candidate.finishReason;
        const safetyRatings = candidate.safetyRatings;
        console.warn(`Finish Reason: ${finishReason}`, safetyRatings);
        let errorText = "The AI generated an empty response.";
        if (finishReason === "SAFETY") {
          errorText =
            "The response was blocked due to safety concerns. Please adjust your prompt.";
        } else if (finishReason) {
          errorText = `The response generation stopped unexpectedly (Reason: ${finishReason}).`;
        }
        throw new Error(errorText);
      }

      const aiResponse = candidate.content.parts[0].text;
      if (isChat) {
        setMessages((prev) => [...prev, { role: "model", text: aiResponse }]);
      }
      return aiResponse; // Return response for specific tasks
    } catch (error) {
      console.error("Gemini API call failed:", error);
      const errorText = `Sorry, I had trouble connecting. ${
        error.message || "Please try again."
      }`;
      if (isChat) {
        setMessages((prev) => [...prev, { role: "model", text: errorText }]);
      }
      return errorText; // Return error for specific tasks
    } finally {
      if (isChat) setLoading(false);
    }
  };

  // --- Feature Functions ---
  const handleGenerateMealPlan = async () => {
    setPlanLoading(true);
    setMealPlan("");
    const nutritionPrompt = `Generate a 1-day sample meal plan for a user whose goal is "muscle gain".
      Estimate ~2500 calories.
      Format it nicely with headings for Breakfast, Lunch, Dinner, and Snacks.
      Do not include any intro or outro text, just the plan itself.`;

    const systemPrompt = `You are a nutrition assistant. Provide only the requested meal plan.`;

    const plan = await callGeminiAPI(nutritionPrompt, systemPrompt);
    // Check if the plan is an error message before setting
    if (!plan.startsWith("Sorry") && !plan.startsWith("API Key missing")) {
      setMealPlan(plan);
    } else {
      setMealPlan("Could not generate plan: " + plan); // Show error in UI
    }
    setPlanLoading(false);
  };

  // --- NEW Music Functions ---
  const handleSpotifyLogin = () => {
    // This is the fake login
    setSpotifyConnected(true);
    setPlaying(true);
    setConnectModalVisible(false);
    setNowPlaying(MOCK_PLAYLIST[0]);
    setPlaylistIndex(0);
  };

  const handlePlayPause = () => {
    setPlaying(!isPlaying);
  };

  const handleNextTrack = () => {
    const nextIndex = (playlistIndex + 1) % MOCK_PLAYLIST.length;
    setPlaylistIndex(nextIndex);
    setNowPlaying(MOCK_PLAYLIST[nextIndex]);
    setPlaying(true); // Auto-play next track
  };

  // --- Render Functions ---
  const renderScreen = () => {
    switch (activeScreen) {
      case "dashboard":
        return (
          <DashboardScreen setLogStatsModalVisible={setLogStatsModalVisible} />
        );
      case "formcheck":
        return (
          <FormCheckScreen setCameraModalVisible={setCameraModalVisible} />
        );
      case "nutrition":
        return (
          <NutritionScreen
            mealPlan={mealPlan}
            planLoading={planLoading}
            onGenerate={handleGenerateMealPlan}
          />
        );
      case "workout":
        return (
          <WorkoutScreen
            setAlternativesModalVisible={setAlternativesModalVisible}
            setCameraModalVisible={setCameraModalVisible}
          />
        );
      // --- ADDED MUSIC CASE ---
      case "music":
        return (
          <MusicScreen
            isConnected={isSpotifyConnected}
            setConnectModalVisible={setConnectModalVisible}
            nowPlaying={nowPlaying}
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onNext={handleNextTrack}
          />
        );
      default:
        return (
          <DashboardScreen setLogStatsModalVisible={setLogStatsModalVisible} />
        );
    }
  };

  // --- Top Navigation Header ---
  const renderHeader = () => (
    <div style={styles.header}>
      <div style={styles.headerLeft}>
        <p style={styles.headerTitle}>FormaFit</p>
        <nav style={styles.nav}>
          {SCREENS.map((screen) => {
            const isActive = activeScreen === screen.id;
            return (
              <button
                key={screen.id}
                style={
                  isActive
                    ? { ...styles.navItem, ...styles.navItemActive }
                    : styles.navItem
                }
                onClick={() => setActiveScreen(screen.id)}
              >
                {/* <screen.icon color={isActive ? COLORS.text : COLORS.textSecondary} /> */}
                <span style={styles.navText}>{screen.name}</span>
              </button>
            );
          })}
        </nav>
      </div>
      <div style={styles.headerRight}>
        <button
          style={styles.aiCoachButton}
          onClick={() => setModalVisible(true)}
        >
          AI Coach
        </button>
        {/* Sign Out Button from image */}
        <button style={styles.signOutButton}>Sign Out</button>
      </div>
    </div>
  );

  // --- Modal Components ---

  const AlternativesModal = () => {
    const [selected, setSelected] = useState(null);

    return (
      <div style={styles.modalOverlay}>
        <div style={styles.modalContainer}>
          <div style={styles.modalSafeArea}>
            <div style={styles.modalHeader}>
              <p style={styles.modalTitle}>Find Alternatives</p>
              <button
                style={styles.modalCloseButton}
                onClick={() => setAlternativesModalVisible(false)}
              >
                <span style={styles.modalClose}>Close</span>
              </button>
            </div>
            <div style={styles.modalContent}>
              <p style={styles.cardText}>What machine is busy?</p>
              {Object.keys(GYM_ALTERNATIVES).map((machine) => (
                <button
                  key={machine}
                  style={styles.modalButton}
                  onClick={() => setSelected(machine)}
                >
                  {machine}
                </button>
              ))}

              {selected && (
                <div style={{ marginTop: "20px" }}>
                  <p style={styles.cardTitle}>Try one of these:</p>
                  {GYM_ALTERNATIVES[selected].map((alt) => (
                    <div key={alt} style={styles.logItem}>
                      <span style={styles.logValue}>{alt}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- Camera Modal ---
  const CameraFeatureModal = () => (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContainer}>
        <div style={styles.modalSafeArea}>
          <div style={styles.modalHeader}>
            <p style={styles.modalTitle}>Camera Feature</p>
            <button
              style={styles.modalCloseButton}
              onClick={() => setCameraModalVisible(false)}
            >
              <span style={styles.modalClose}>Close</span>
            </button>
          </div>
          <div style={styles.modalContent}>
            <p style={styles.cardTitle}>Real-Time Form Correction</p>
            <p style={styles.cardText}>
              This feature uses your device's camera and advanced computer
              vision to provide real-time feedback on your exercise form, count
              your reps, and track your sets.
            </p>
            <p style={{ ...styles.cardText, marginTop: "15px" }}>
              Camera access is not available in this web-based preview. In the
              final mobile app, you would be prompted for camera permissions
              here.
            </p>
            <button
              style={{ ...styles.primaryButton, marginTop: "20px" }}
              onClick={() => setCameraModalVisible(false)}
            >
              Got It
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // --- Log Stats Modal ---
  const LogStatsModal = () => {
    const [sleep, setSleep] = useState("");
    const [stress, setStress] = useState("");
    const [hrv, setHrv] = useState("");
    const [soreness, setSoreness] = useState("");

    const handleSave = () => {
      // In a real app, you'd save this to state or a database
      console.log("Logged Stats:", { sleep, stress, hrv, soreness });
      // Here you could update the dashboard stats, but for now we just close
      setLogStatsModalVisible(false);
    };

    return (
      <div style={styles.modalOverlay}>
        <div style={styles.modalContainer}>
          <div style={styles.modalSafeArea}>
            <div style={styles.modalHeader}>
              <p style={styles.modalTitle}>Log Today's Stats</p>
              <button
                style={styles.modalCloseButton}
                onClick={() => setLogStatsModalVisible(false)}
              >
                <span style={styles.modalClose}>Close</span>
              </button>
            </div>
            <div style={styles.modalContent}>
              <p style={styles.cardText}>
                Log your readiness scores to track recovery.
              </p>

              <label style={styles.modalLabel}>Sleep (hours)</label>
              <input
                style={styles.modalInput}
                placeholder="e.g., 7.5"
                value={sleep}
                onChange={(e) => setSleep(e.target.value)}
                type="number"
              />

              <label style={styles.modalLabel}>Stress (1-10)</label>
              <input
                style={styles.modalInput}
                placeholder="e.g., 3"
                value={stress}
                onChange={(e) => setStress(e.target.value)}
                type="number"
              />

              <label style={styles.modalLabel}>HRV</label>
              <input
                style={styles.modalInput}
                placeholder="e.g., 52"
                value={hrv}
                onChange={(e) => setHrv(e.target.value)}
                type="number"
              />

              <label style={styles.modalLabel}>Soreness (1-10)</label>
              <input
                style={styles.modalInput}
                placeholder="e.g., 4"
                value={soreness}
                onChange={(e) => setSoreness(e.target.value)}
                type="number"
              />

              <button
                style={{ ...styles.primaryButton, marginTop: "10px" }}
                onClick={handleSave}
              >
                Save Stats
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- NEW Spotify Modal ---
  const SpotifyConnectModal = () => (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContainer}>
        <div style={styles.modalSafeArea}>
          <div style={styles.modalHeader}>
            <p style={styles.modalTitle}>Connect to Spotify</p>
            <button
              style={styles.modalCloseButton}
              onClick={() => setConnectModalVisible(false)}
            >
              <span style={styles.modalClose}>Close</span>
            </button>
          </div>
          <div style={styles.modalContent}>
            <p style={styles.cardText}>
              To play music based on your workout intensity, FormaFit needs to
              connect to your Spotify account.
            </p>
            <p
              style={{
                ...styles.cardText,
                fontSize: "12px",
                color: COLORS.textSecondary,
                marginTop: "10px",
              }}
            >
              (This is a simulation. Clicking below will fake a successful
              login.)
            </p>
            <button
              style={{
                ...styles.primaryButton,
                background: COLORS.spotifyGreen,
                marginTop: "20px",
              }}
              onClick={handleSpotifyLogin}
            >
              Log in with Spotify
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const AppMessagePopup = () => (
    <div style={styles.popupContainer}>
      <p style={styles.popupText}>{appMessage}</p>
    </div>
  );

  // --- Main Return ---
  return (
    <div style={styles.safeArea}>
      {/* --- App Header (New) --- */}
      {renderHeader()}

      {/* --- Main Content Area --- */}
      <div style={styles.contentArea}>{renderScreen()}</div>

      {/* --- Modals --- */}
      {isAlternativesModalVisible && <AlternativesModal />}
      {isCameraModalVisible && <CameraFeatureModal />}
      {isLogStatsModalVisible && <LogStatsModal />}
      {isSpotifyModalVisible && <SpotifyConnectModal />}
      {appMessage && <AppMessagePopup />}

      {/* --- AI Assistant Modal --- */}
      {modalVisible && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContainer}>
            <div style={styles.modalSafeArea}>
              {/* Modal Header */}
              <div style={styles.modalHeader}>
                <p style={styles.modalTitle}>FormaFit AI</p>
                <button
                  style={styles.modalCloseButton}
                  onClick={() => setModalVisible(false)}
                >
                  <span style={styles.modalClose}>Close</span>
                </button>
              </div>

              {/* Chat Messages */}
              <div style={styles.chatContainer} ref={scrollViewRef}>
                {messages.length === 0 && (
                  <div style={styles.chatBubbleModel}>
                    <p style={styles.chatText}>
                      Hi! I'm your AI fitness assistant. Ask me anything about
                      workouts, nutrition, or form!
                    </p>
                  </div>
                )}
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    style={
                      msg.role === "user"
                        ? styles.chatBubbleUser
                        : styles.chatBubbleModel
                    }
                  >
                    <p style={styles.chatText}>{msg.text}</p>
                  </div>
                ))}
                {loading && (
                  <div style={styles.chatBubbleModel}>
                    <p style={styles.chatText}>Loading...</p>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div style={styles.inputContainer}>
                <input
                  style={styles.textInput}
                  placeholder="Ask a fitness question..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && !loading && prompt) {
                      callGeminiAPI(prompt);
                    }
                  }}
                />
                <button
                  style={
                    loading || !prompt
                      ? { ...styles.sendButton, ...styles.sendButtonDisabled }
                      : styles.sendButton
                  }
                  onClick={() => callGeminiAPI(prompt)}
                  disabled={loading || !prompt}
                >
                  <span style={styles.sendButtonText}>Send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Styles ---
const styles = {
  safeArea: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    maxHeight: "100vh",
    backgroundColor: COLORS.background,
    fontFamily: "'Inter', Arial, sans-serif",
    color: COLORS.text,
  },
  // --- Header Styles ---
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 30px",
    height: "70px",
    backgroundColor: COLORS.surface,
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
    zIndex: 10,
    borderBottom: `1px solid ${COLORS.border}`,
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: "24px",
    fontWeight: "bold",
    margin: 0,
    marginRight: "40px",
  },
  nav: {
    display: "flex",
    gap: "10px",
  },
  navItem: {
    backgroundColor: "transparent",
    border: "none",
    color: COLORS.textSecondary,
    fontSize: "15px",
    fontWeight: "600",
    padding: "10px 15px",
    cursor: "pointer",
    borderRadius: "8px",
    transition: "background-color 0.2s, color 0.2s",
  },
  navItemActive: {
    color: COLORS.text,
    backgroundColor: COLORS.secondary,
  },
  navText: {
    // marginLeft: '8px', // Icons removed for now
  },
  aiCoachButton: {
    background: COLORS.primaryGradient,
    color: COLORS.text,
    fontWeight: "bold",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "15px",
    transition: "opacity 0.2s",
    marginRight: "15px",
  },
  signOutButton: {
    backgroundColor: "transparent",
    border: `1px solid ${COLORS.border}`,
    color: COLORS.textSecondary,
    fontWeight: "600",
    padding: "9px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
    transition: "background-color 0.2s",
  },
  // --- Content Area ---
  contentArea: {
    flex: 1,
    overflowY: "auto",
    backgroundColor: COLORS.background,
  },
  screenContainer: {
    padding: "30px",
    maxWidth: "1200px",
    margin: "0 auto", // Center the content
  },
  screenTitle: {
    fontSize: "32px",
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: "30px",
  },
  screenText: {
    fontSize: "18px",
    color: COLORS.textSecondary,
    marginBottom: "30px",
    marginTop: "-20px",
  },
  // --- Card Styles ---
  card: {
    backgroundColor: COLORS.card, // New card color
    borderRadius: "12px",
    padding: "25px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
    border: `1px solid ${COLORS.border}`,
  },
  cardTitle: {
    fontSize: "20px",
    fontWeight: "bold",
    color: COLORS.text,
    margin: 0,
    marginBottom: "20px",
  },
  cardText: {
    fontSize: "15px",
    color: "#DDD",
    lineHeight: "22px",
    margin: 0,
  },
  primaryButton: {
    background: COLORS.primaryGradient,
    color: COLORS.text,
    fontWeight: "bold",
    padding: "15px 20px",
    borderRadius: "25px",
    border: "none",
    cursor: "pointer",
    textAlign: "center",
    fontSize: "16px",
    marginTop: "20px",
    width: "auto", // No longer full width
    minWidth: "200px",
    transition: "opacity 0.2s",
  },
  secondaryButton: {
    backgroundColor: COLORS.secondary,
    color: COLORS.text,
    fontWeight: "bold",
    padding: "15px 20px",
    borderRadius: "25px",
    border: `1px solid ${COLORS.border}`,
    cursor: "pointer",
    textAlign: "center",
    fontSize: "16px",
    marginTop: "10px",
    width: "auto", // No longer full width
    minWidth: "200px",
    transition: "background-color 0.2s",
  },
  modalButton: {
    backgroundColor: COLORS.secondary,
    color: COLORS.text,
    fontWeight: "bold",
    padding: "15px 20px",
    borderRadius: "25px",
    border: `1px solid ${COLORS.border}`,
    cursor: "pointer",
    textAlign: "center",
    fontSize: "16px",
    marginTop: "10px",
    width: "100%",
    transition: "background-color 0.2s",
  },
  // --- Nutrition Screen Specific ---
  mealPlanText: {
    color: COLORS.text,
    fontSize: "15px",
    lineHeight: "22px",
    whiteSpace: "pre-wrap",
    fontFamily: "inherit",
  },
  // --- Dashboard Screen Specific ---
  recoveryCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  statGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)", // 1x4 Grid
    gap: "20px",
    marginBottom: "20px",
  },
  statCard: {
    backgroundColor: COLORS.card,
    borderRadius: "12px",
    padding: "20px",
    border: `1px solid ${COLORS.border}`,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: "14px",
    margin: "10px 0 4px 0",
  },
  statValue: {
    color: COLORS.text,
    fontSize: "22px",
    fontWeight: "bold",
    margin: 0,
  },
  graphGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px",
  },
  logItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 15px",
    backgroundColor: COLORS.secondary,
    borderRadius: "8px",
    marginBottom: "8px",
  },
  logValue: {
    color: COLORS.text,
    fontSize: "15px",
    fontWeight: "600",
  },
  // --- Chart Styles ---
  chartContainer: {
    width: "100%",
    paddingTop: "10px",
  },
  chartAxisLabel: {
    fontSize: "12px",
    fill: COLORS.textSecondary,
    fontFamily: "inherit",
  },
  chartGridLine: {
    stroke: "rgba(255, 255, 255, 0.1)",
    strokeDasharray: "2 4",
  },
  chartLegend: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: "15px",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    margin: "0 10px",
  },
  legendLabel: {
    color: COLORS.textSecondary,
    fontSize: "13px",
  },
  // --- Music Screen Specific ---
  nowPlaying: {
    display: "flex",
    alignItems: "center",
    marginTop: "20px",
  },
  albumArt: {
    width: "50px",
    height: "50px",
    borderRadius: "8px",
    backgroundColor: COLORS.secondary,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    color: "#888",
    marginRight: "15px",
  },
  songTitle: {
    color: COLORS.text,
    fontWeight: "bold",
    fontSize: "16px",
    margin: 0,
  },
  songArtist: {
    color: COLORS.textSecondary,
    fontSize: "14px",
    margin: 0,
  },
  musicControls: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "20px",
  },
  controlButton: {
    background: "none",
    border: "none",
    cursor: "pointer",
    margin: "0 15px",
  },
  // --- AI Modal Styles ---
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContainer: {
    display: "flex",
    width: "100%",
    height: "100%",
    maxWidth: "600px",
    maxHeight: "80vh",
    backgroundColor: COLORS.surface,
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
    border: `1px solid ${COLORS.border}`,
    flexDirection: "column",
  },
  modalSafeArea: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden", // Prevent safe area from scrolling
  },
  modalHeader: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px",
    borderBottom: `1px solid ${COLORS.border}`,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: "20px",
    fontWeight: "bold",
    margin: 0,
  },
  modalCloseButton: {
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
    padding: 0,
  },
  modalClose: {
    color: COLORS.primary,
    fontSize: "16px",
    fontWeight: "600",
  },
  modalContent: {
    padding: "20px",
    overflowY: "auto", // Make content scrollable if it overflows
    flex: 1, // Allow content to take available space
  },
  modalLabel: {
    fontSize: "14px",
    fontWeight: "500",
    color: COLORS.textSecondary,
    marginBottom: "8px",
    display: "block",
  },
  modalInput: {
    width: "calc(100% - 40px)",
    backgroundColor: COLORS.background,
    borderRadius: "10px",
    padding: "15px 20px",
    color: COLORS.text,
    fontSize: "16px",
    border: `1px solid ${COLORS.border}`,
    marginBottom: "15px",
  },
  // --- Chat Styles (SCROLL FIX) ---
  chatContainer: {
    flex: 1, // Allow chat container to grow and shrink
    padding: "10px 20px",
    overflowY: "auto", // Make this specific container scroll
  },
  chatBubbleUser: {
    background: COLORS.primaryGradient,
    color: COLORS.text,
    padding: "12px 18px",
    borderRadius: "20px 20px 5px 20px",
    alignSelf: "flex-end",
    maxWidth: "80%",
    marginBottom: "10px",
    marginLeft: "auto",
  },
  chatBubbleModel: {
    backgroundColor: COLORS.secondary,
    padding: "12px 18px",
    borderRadius: "20px 20px 20px 5px",
    alignSelf: "flex-start",
    maxWidth: "80%",
    marginBottom: "10px",
    marginRight: "auto",
  },
  chatText: {
    color: COLORS.text,
    fontSize: "16px",
    lineHeight: "22px",
    margin: 0,
    whiteSpace: "pre-wrap",
    wordWrap: "break-word",
  },
  inputContainer: {
    display: "flex",
    flexDirection: "row",
    padding: "20px",
    borderTop: `1px solid ${COLORS.border}`,
    backgroundColor: COLORS.surface,
  },
  textInput: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: "25px",
    padding: "12px 20px",
    color: COLORS.text,
    fontSize: "16px",
    marginRight: "10px",
    border: "none",
  },
  sendButton: {
    background: COLORS.primaryGradient,
    borderRadius: "25px",
    justifyContent: "center",
    alignItems: "center",
    padding: "0 20px",
    border: "none",
    cursor: "pointer",
  },
  sendButtonDisabled: {
    background: "#555",
    cursor: "not-allowed",
  },
  sendButtonText: {
    color: COLORS.text,
    fontSize: "16px",
    fontWeight: "bold",
  },
  // --- App Message Popup ---
  popupContainer: {
    position: "fixed",
    bottom: "30px",
    right: "30px",
    background: COLORS.primaryGradient,
    padding: "15px 20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
    zIndex: 2000,
    textAlign: "center",
  },
  popupText: {
    color: COLORS.text,
    margin: 0,
    fontWeight: "600",
  },
};
