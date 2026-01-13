<template>
  <div class="learning-statistics">
    <div class="stats-cards">
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-number">{{ totalUsers }}</div>
          <div class="stat-label">总用户数</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-number">{{ totalCourses }}</div>
          <div class="stat-label">总课程数</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-number">{{ totalEnrollments }}</div>
          <div class="stat-label">总学习人数</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-number">{{ totalLearningHours }}</div>
          <div class="stat-label">总学习时长(小时)</div>
        </div>
      </el-card>
    </div>
    
    <div class="chart-container">
      <el-card>
        <template slot="header">
          <div class="card-header">
            <span>学习数据趋势</span>
            <el-select v-model="dateRange" placeholder="选择时间范围" style="width: 150px;">
              <el-option label="近7天" value="7"></el-option>
              <el-option label="近30天" value="30"></el-option>
              <el-option label="近90天" value="90"></el-option>
            </el-select>
          </div>
        </template>
        <div id="learningChart" style="height: 400px;"></div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { getLearningStatistics } from '@/api/statistics'
import * as echarts from 'echarts'

export default {
  data() {
    return {
      dateRange: '7',
      totalUsers: 0,
      totalCourses: 0,
      totalEnrollments: 0,
      totalLearningHours: 0,
      learningChart: null
    }
  },
  mounted() {
    this.loadStatistics()
    this.initChart()
  },
  methods: {
    loadStatistics() {
      const params = { dateRange: this.dateRange }
      getLearningStatistics(params).then(response => {
        const data = response.data
        this.totalUsers = data.totalUsers
        this.totalCourses = data.totalCourses
        this.totalEnrollments = data.totalEnrollments
        this.totalLearningHours = data.totalLearningHours
        this.updateChart(data.chartData)
      })
    },
    initChart() {
      this.learningChart = echarts.init(document.getElementById('learningChart'))
    },
    updateChart(chartData) {
      const option = {
        title: {
          text: '每日学习人数和时长'
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ['学习人数', '学习时长(小时)']
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: chartData.dates
        },
        yAxis: [
          {
            type: 'value',
            name: '学习人数',
            position: 'left'
          },
          {
            type: 'value',
            name: '学习时长(小时)',
            position: 'right'
          }
        ],
        series: [
          {
            name: '学习人数',
            type: 'line',
            data: chartData.users
          },
          {
            name: '学习时长(小时)',
            type: 'line',
            yAxisIndex: 1,
            data: chartData.hours
          }
        ]
      }
      this.learningChart.setOption(option)
    }
  }
}
</script>

<style scoped>
.stats-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  flex: 1;
  min-width: 200px;
}

.stat-content {
  text-align: center;
}

.stat-number {
  font-size: 36px;
  font-weight: bold;
  color: #409EFF;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 18px;
  color: #606266;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>