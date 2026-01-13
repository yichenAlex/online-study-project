<template>
  <div class="sales-statistics">
    <div class="stats-cards">
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-number">{{ totalOrders }}</div>
          <div class="stat-label">总订单数</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-number">{{ totalRevenue }}</div>
          <div class="stat-label">总销售额</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-number">{{ averageOrder }}</div>
          <div class="stat-label">平均客单价</div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-number">{{ conversionRate }}</div>
          <div class="stat-label">转化率</div>
        </div>
      </el-card>
    </div>
    
    <div class="chart-container">
      <el-card>
        <template slot="header">
          <div class="card-header">
            <span>销售数据趋势</span>
            <el-select v-model="dateRange" placeholder="选择时间范围" style="width: 150px;">
              <el-option label="近7天" value="7"></el-option>
              <el-option label="近30天" value="30"></el-option>
              <el-option label="近90天" value="90"></el-option>
            </el-select>
          </div>
        </template>
        <div id="salesChart" style="height: 400px;"></div>
      </el-card>
    </div>
  </div>
</template>

<script>
import { getSalesStatistics } from '@/api/statistics'
import * as echarts from 'echarts'

export default {
  data() {
    return {
      dateRange: '7',
      totalOrders: 0,
      totalRevenue: 0,
      averageOrder: 0,
      conversionRate: 0,
      salesChart: null
    }
  },
  mounted() {
    this.loadStatistics()
    this.initChart()
  },
  methods: {
    loadStatistics() {
      const params = { dateRange: this.dateRange }
      getSalesStatistics(params).then(response => {
        const data = response.data
        this.totalOrders = data.totalOrders
        this.totalRevenue = data.totalRevenue
        this.averageOrder = data.averageOrder
        this.conversionRate = data.conversionRate
        this.updateChart(data.chartData)
      })
    },
    initChart() {
      this.salesChart = echarts.init(document.getElementById('salesChart'))
    },
    updateChart(chartData) {
      const option = {
        title: {
          text: '每日订单数和销售额'
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: ['订单数', '销售额']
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
            name: '订单数',
            position: 'left'
          },
          {
            type: 'value',
            name: '销售额',
            position: 'right'
          }
        ],
        series: [
          {
            name: '订单数',
            type: 'line',
            data: chartData.orders
          },
          {
            name: '销售额',
            type: 'line',
            yAxisIndex: 1,
            data: chartData.revenue
          }
        ]
      }
      this.salesChart.setOption(option)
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