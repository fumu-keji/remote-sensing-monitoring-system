<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    color: ["#409eff", "#67c23a", "#e6a23c", "#f56c6c"],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    legend: {
      data: ["待处理", "处理中", "已结案", "超期"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "待处理",
        type: "bar",
        data: [12, 15, 10, 18, 14, 20, 16, 22, 19, 25, 21, 18],
      },
      {
        name: "处理中",
        type: "bar",
        data: [8, 12, 15, 10, 16, 14, 18, 15, 20, 17, 22, 19],
      },
      {
        name: "已结案",
        type: "bar",
        data: [20, 25, 22, 28, 30, 26, 32, 35, 31, 38, 34, 40],
      },
      {
        name: "超期",
        type: "bar",
        data: [2, 3, 1, 4, 2, 5, 3, 4, 2, 6, 3, 5],
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
