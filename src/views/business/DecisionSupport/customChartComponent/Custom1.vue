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
    tooltip: {
      trigger: "item",
    },
    legend: {
      data: ["北京市", "上海市", "深圳市"],
      bottom: 0,
    },
    radar: {
      indicator: [
        {
          name: "合规性",
          max: 100,
        },
        {
          name: "效率性",
          max: 100,
        },
        {
          name: "有效性",
          max: 100,
        },
        {
          name: "创新性",
          max: 100,
        },
        {
          name: "覆盖度",
          max: 100,
        },
        {
          name: "响应速度",
          max: 100,
        },
      ],
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: [95, 90, 92, 88, 94, 91],
            name: "北京市",
          },
          {
            value: [93, 89, 90, 85, 92, 88],
            name: "上海市",
          },
          {
            value: [91, 88, 89, 92, 89, 87],
            name: "深圳市",
          },
        ],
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
