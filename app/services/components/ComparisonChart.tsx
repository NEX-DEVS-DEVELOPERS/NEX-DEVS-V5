'use client'

import { motion } from 'framer-motion'
import { Bar, Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import { fadeInUp, viewport } from '../utils/animations'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend
)

interface ComparisonDataPoint {
  label: string
  nexDevs: number
  competitors: { name: string; value: number }[]
}

interface ComparisonChartProps {
  type?: 'bar' | 'radar'
  title: string
  data: ComparisonDataPoint[]
  maxValue?: number
  subtitle?: string
  explanatoryText?: string
}

export default function ComparisonChart({
  type = 'bar',
  title,
  data,
  maxValue = 100,
  subtitle,
  explanatoryText
}: ComparisonChartProps) {
  const labels = data.map(d => d.label)
  const nexDevsData = data.map(d => d.nexDevs)
  
  // Get unique competitor names
  const competitorNames = Array.from(
    new Set(data.flatMap(d => d.competitors.map(c => c.name)))
  )
  
  const datasets = [
    {
      label: 'NEX-DEVS',
      data: nexDevsData,
      backgroundColor: 'rgba(168, 85, 247, 0.8)',
      borderColor: 'rgba(168, 85, 247, 1)',
      borderWidth: 2,
      ...(type === 'radar' && {
        pointBackgroundColor: 'rgba(168, 85, 247, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(168, 85, 247, 1)'
      })
    },
    ...competitorNames.map((name, index) => {
      const colors = [
        { bg: 'rgba(59, 130, 246, 0.6)', border: 'rgba(59, 130, 246, 1)' },
        { bg: 'rgba(16, 185, 129, 0.6)', border: 'rgba(16, 185, 129, 1)' },
        { bg: 'rgba(245, 158, 11, 0.6)', border: 'rgba(245, 158, 11, 1)' }
      ]
      const color = colors[index % colors.length]
      
      return {
        label: name,
        data: data.map(d => {
          const competitor = d.competitors.find(c => c.name === name)
          return competitor ? competitor.value : 0
        }),
        backgroundColor: color.bg,
        borderColor: color.border,
        borderWidth: 2,
        ...(type === 'radar' && {
          pointBackgroundColor: color.border,
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: color.border
        })
      }
    })
  ]

  const chartData = {
    labels,
    datasets
  }

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#e5e7eb',
          font: {
            size: 12,
            weight: '500'
          },
          padding: 15
        }
      },
      title: {
        display: true,
        text: title,
        color: '#f3f4f6',
        font: {
          size: 18,
          weight: 'bold'
        },
        padding: {
          top: 10,
          bottom: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        titleColor: '#fff',
        bodyColor: '#e5e7eb',
        borderColor: 'rgba(168, 85, 247, 0.5)',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context: any) {
            return `${context.dataset.label}: ${context.parsed.y || context.parsed.r}%`
          }
        }
      }
    },
    scales: type === 'bar' ? {
      y: {
        beginAtZero: true,
        max: maxValue,
        ticks: {
          color: '#9ca3af',
          callback: function(value: any) {
            return value + '%'
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      },
      x: {
        ticks: {
          color: '#9ca3af',
          maxRotation: 45,
          minRotation: 0
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        }
      }
    } : {
      r: {
        beginAtZero: true,
        max: maxValue,
        ticks: {
          color: '#9ca3af',
          backdropColor: 'transparent',
          callback: function(value: any) {
            return value + '%'
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        pointLabels: {
          color: '#e5e7eb',
          font: {
            size: 11
          }
        }
      }
    }
  }

  return (
    <motion.div
      initial="initial"
      whileInView="whileInView"
      viewport={viewport}
      variants={fadeInUp}
      className="w-full"
    >
      {explanatoryText && (
        <motion.div
          variants={fadeInUp}
          className="mb-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.1)]"
        >
          <p className="text-blue-300 text-sm md:text-base leading-relaxed">
            <span className="font-semibold">💡 Note: </span>
            {explanatoryText}
          </p>
        </motion.div>
      )}
      
      <motion.div
        variants={fadeInUp}
        className="w-full bg-black border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] transition-shadow duration-300"
      >
        {subtitle && (
          <p className="text-gray-400 text-center text-sm mb-4">{subtitle}</p>
        )}
        <div className="h-[400px]">
          {type === 'bar' ? (
            <Bar data={chartData} options={options} />
          ) : (
            <Radar data={chartData} options={options} />
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

