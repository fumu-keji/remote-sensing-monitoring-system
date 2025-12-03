<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_1"
        class="card_1"
        shadow="always"
        title="分析评估"
        headerColor="#000"
        :headerShow="true"
      >
      </card-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="8293837581582374.png"
            />
            <normal-component id="normal_2" ref="normal_2" class="normal_2">
              <text-component
                id="text_3"
                ref="text_3"
                class="text_3"
                text="156"
              />
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="在评修复项目数"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="8293837839532070.png"
            />
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="8"
              />
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="本期新增预警数"
              />
            </normal-component>
          </flex-component>
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="8293837581582374.png"
            />
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_7"
                ref="text_7"
                class="text_7"
                text="42"
              />
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="已完成评估报告数"
              />
            </normal-component>
          </flex-component>
        </flex-component>
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <flex-component id="flex_9" ref="flex_9" class="flex_9">
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="评估指标："
            />
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </flex-component>
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <text-component
              id="text_10"
              ref="text_10"
              class="text_10"
              text="预警级别："
            />
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              :compReadonly="false"
              v-model="modelOption.select_2"
              :optionItem="select2OptionItemsList"
            />
          </flex-component>
          <flex-component id="flex_11" ref="flex_11" class="flex_11">
            <text-component
              id="text_11"
              ref="text_11"
              class="text_11"
              text="项目状态："
            />
            <select-component
              ref="select_3"
              id="select_3"
              class="select_3"
              :compReadonly="false"
              v-model="modelOption.select_3"
              :optionItem="select3OptionItemsList"
            />
          </flex-component>
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            icon="Plus"
            buttonText="新增修复项目"
          />
        </flex-component>
        <normal-component id="normal_5" ref="normal_5" class="normal_5">
          <!-- 选项卡 -->
          <el-tabs
            id="tabs_1"
            class="tabs_1 tabs-render-box custom-tabs-default"
            :style="{ '--tabsItemColor': '#303133' }"
            v-model="tabs1ActiveName"
            tab-position="top"
            type="card"
          >
            <el-tab-pane name="Gjyklc" label="指标管理">
              <template v-if="tabs1ActiveName === 'Gjyklc'">
                <normal-component id="normal_6" ref="normal_6" class="normal_6">
                  <!-- 高级表格 -->
                  <div id="table_1" class="table_1 table-render-box">
                    <el-table
                      class="custom-table-default"
                      highlight-current-row
                      :data="table1List"
                      :tooltip-options="{
                        'popper-class':
                          'custom-table-tool-tips-default table-tool-tips',
                      }"
                      :style="{ '--lineHeight': '23px' }"
                      @select="table1Select"
                      @select-all="table1SelectAll"
                      :stripe="true"
                      :border="true"
                      max-height="800"
                    >
                      <!-- 表格列 -->
                      <el-table-column
                        prop="name"
                        label="指标名称"
                        width=""
                        minWidth="150"
                        align="left"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="category"
                        label="指标类别"
                        width=""
                        minWidth="120"
                        align="left"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="value"
                        label="当前值"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="threshold"
                        label="阈值"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="status"
                        label="状态"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                        <template #default="scope">
                          <component
                            :is="$tableUtils.setTableColumnCompName('tagText')"
                            :style="
                              $tableUtils.setConfigureComponentStyle('center')
                            "
                            :configObject="table1CustomData.status.configData"
                            :filterArray="table1CustomData.status.filterData"
                            :columnValue="scope.row.status"
                          />
                        </template>
                      </el-table-column>
                      <!-- 操作列 -->
                      <el-table-column
                        label="操作"
                        type="operateButton"
                        width="222"
                        align="left"
                      >
                        <template #default="scope">
                          <div class="operate-box operate-box-left">
                            <button-component
                              icon=""
                              type="primary"
                              :style="{ 'margin-left': '0px' }"
                              plain
                              compSize="default"
                              buttonText="查看详情"
                            />
                            <button-component
                              icon=""
                              type="warning"
                              :style="{ 'margin-left': '10px' }"
                              plain
                              compSize="default"
                              buttonText="编辑"
                            />
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      background
                      :popper-class="$setPopperClass('default')"
                      layout="total, sizes, prev, pager, next, jumper"
                      class="custom-pagination-default"
                      :total="table1Total"
                      v-model:page-size="table1PageSize"
                      :page-sizes="[10, 20, 50, 100]"
                      v-model:current-page="table1PageNumber"
                    >
                    </el-pagination>
                  </div>
                </normal-component>
              </template>
            </el-tab-pane>
            <el-tab-pane name="Obxjnh" label="修复项目">
              <template v-if="tabs1ActiveName === 'Obxjnh'">
                <normal-component id="normal_7" ref="normal_7" class="normal_7">
                  <!-- 高级表格 -->
                  <div id="table_2" class="table_2 table-render-box">
                    <el-table
                      class="custom-table-default"
                      highlight-current-row
                      :data="table2List"
                      :tooltip-options="{
                        'popper-class':
                          'custom-table-tool-tips-default table-tool-tips',
                      }"
                      :style="{ '--lineHeight': '23px' }"
                      @select="table2Select"
                      @select-all="table2SelectAll"
                      :stripe="true"
                      :border="true"
                      max-height="400"
                    >
                      <!-- 表格列 -->
                      <el-table-column
                        prop="name"
                        label="项目名称"
                        width=""
                        minWidth="180"
                        align="left"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="region"
                        label="所在区域"
                        width=""
                        minWidth="120"
                        align="left"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="startDate"
                        label="开始时间"
                        width=""
                        minWidth="120"
                        align="left"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="endDate"
                        label="结束时间"
                        width=""
                        minWidth="120"
                        align="left"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="status"
                        label="项目状态"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                        <template #default="scope">
                          <component
                            :is="$tableUtils.setTableColumnCompName('tagText')"
                            :style="
                              $tableUtils.setConfigureComponentStyle('center')
                            "
                            :configObject="table2CustomData.status.configData"
                            :filterArray="table2CustomData.status.filterData"
                            :columnValue="scope.row.status"
                          />
                        </template>
                      </el-table-column>
                      <!-- 操作列 -->
                      <el-table-column
                        label="操作"
                        type="operateButton"
                        width="258"
                        align="left"
                      >
                        <template #default="scope">
                          <div class="operate-box operate-box-left">
                            <button-component
                              icon=""
                              type="primary"
                              :style="{ 'margin-left': '0px' }"
                              plain
                              compSize="default"
                              buttonText="查看详情"
                            />
                            <button-component
                              icon=""
                              type="success"
                              :style="{ 'margin-left': '10px' }"
                              plain
                              compSize="default"
                              buttonText="生成报告"
                            />
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      background
                      :popper-class="$setPopperClass('default')"
                      layout="total, sizes, prev, pager, next, jumper"
                      class="custom-pagination-default"
                      :total="table2Total"
                      v-model:page-size="table2PageSize"
                      :page-sizes="[10, 20, 50, 100]"
                      v-model:current-page="table2PageNumber"
                    >
                    </el-pagination>
                  </div>
                </normal-component>
              </template>
            </el-tab-pane>
            <el-tab-pane name="Beigmq" label="风险预警">
              <template v-if="tabs1ActiveName === 'Beigmq'">
                <normal-component id="normal_8" ref="normal_8" class="normal_8">
                  <!-- 高级表格 -->
                  <div id="table_3" class="table_3 table-render-box">
                    <el-table
                      class="custom-table-default"
                      highlight-current-row
                      :data="table3List"
                      :tooltip-options="{
                        'popper-class':
                          'custom-table-tool-tips-default table-tool-tips',
                      }"
                      :style="{ '--lineHeight': '23px' }"
                      @select="table3Select"
                      @select-all="table3SelectAll"
                      :stripe="true"
                      :border="true"
                      max-height="400"
                    >
                      <!-- 表格列 -->
                      <el-table-column
                        prop="indicator"
                        label="预警指标"
                        width=""
                        minWidth="150"
                        align="left"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="level"
                        label="预警级别"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                        <template #default="scope">
                          <component
                            :is="$tableUtils.setTableColumnCompName('tagText')"
                            :style="
                              $tableUtils.setConfigureComponentStyle('center')
                            "
                            :configObject="table3CustomData.level.configData"
                            :filterArray="table3CustomData.level.filterData"
                            :columnValue="scope.row.level"
                          />
                        </template>
                      </el-table-column>
                      <el-table-column
                        prop="region"
                        label="影响区域"
                        width=""
                        minWidth="120"
                        align="left"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="createTime"
                        label="预警时间"
                        width=""
                        minWidth="150"
                        align="left"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="status"
                        label="处理状态"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                        <template #default="scope">
                          <component
                            :is="$tableUtils.setTableColumnCompName('tagText')"
                            :style="
                              $tableUtils.setConfigureComponentStyle('center')
                            "
                            :configObject="table3CustomData.status.configData"
                            :filterArray="table3CustomData.status.filterData"
                            :columnValue="scope.row.status"
                          />
                        </template>
                      </el-table-column>
                      <!-- 操作列 -->
                      <el-table-column
                        label="操作"
                        type="operateButton"
                        width="258"
                        align="left"
                      >
                        <template #default="scope">
                          <div class="operate-box operate-box-left">
                            <button-component
                              icon=""
                              type="primary"
                              :style="{ 'margin-left': '0px' }"
                              plain
                              compSize="default"
                              buttonText="处理预警"
                            />
                            <button-component
                              icon=""
                              type="info"
                              :style="{ 'margin-left': '10px' }"
                              plain
                              compSize="default"
                              buttonText="查看详情"
                            />
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      background
                      :popper-class="$setPopperClass('default')"
                      layout="total, sizes, prev, pager, next, jumper"
                      class="custom-pagination-default"
                      :total="table3Total"
                      v-model:page-size="table3PageSize"
                      :page-sizes="[10, 20, 50, 100]"
                      v-model:current-page="table3PageNumber"
                    >
                    </el-pagination>
                  </div>
                </normal-component>
              </template>
            </el-tab-pane>
          </el-tabs>
        </normal-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="新增修复项目"
        v-model:dialogVisible="dialog1Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_1"
          class="form_1 form-render-box"
          ref="form_1"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_1"
              id="input_1"
              class="input_1"
              label-width="140px"
              label="项目名称"
              prop="input_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入项目名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入项目名称"
                  v-model="modelOption.input_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="所在区域"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择所在区域',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择所在区域"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_range_picker_1"
              id="date_range_picker_1"
              class="date_range_picker_1"
              label-width="140px"
              label="起止时间"
              prop="date_range_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择起止时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-range-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :editable="true"
                  v-model:value="modelOption.date_range_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="预期目标"
              prop="textarea_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入预期目标',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入预期目标"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="600px"
        title="预警处理"
        v-model:dialogVisible="dialog2Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="140px"
              label="处理措施"
              prop="textarea_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入处理措施',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入处理措施"
                  v-model="modelOption.textarea_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="处理人"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入处理人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入处理人"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="140px"
              label="处理结果"
              prop="textarea_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入处理结果',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入处理结果"
                  v-model="modelOption.textarea_3"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="800px"
        title="指标详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog3Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="基本信息"
          :column="2"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <normal-component id="normal_9" ref="normal_9" class="normal_9">
          <text-component
            id="text_12"
            ref="text_12"
            class="text_12"
            text="历史数据趋势"
          />
          <custom-1 class="custom_1" />
        </normal-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./AnalysisAssessment";
import mixinConfig from "./AnalysisAssessmentConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "AnalysisAssessment",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_4: "",
        select_3: "",
        input_1: "",
        input_2: "",
        select_2: "",
        select_1: "",
        textarea_3: "",
        textarea_1: "",
        textarea_2: "",
        date_range_picker_1: "",
      },
      dialog3Flag: false,
      descriptions1DescriptionsData: {
        JianCePinLu5: "每日",
        ZhiBiaoLeiBie2: "水质指标",
        DangQianZhi3: "7.2",
        ShuJuLaiYuan6: "自动监测站",
        ZhiBiaoMingCheng1: "水质pH值",
        YuZhiFanWei4: "6.5-8.5",
      },
      dialog2Flag: false,
      dialog1Flag: false,
      tabs1ActiveName: "Gjyklc",
      table3List: [
        {
          indicator: "氨氮含量",
          level: "medium",
          createTime: "2024-03-15 14:30",
          id: "HIoxiN",
          region: "东湖流域",
          status: "pending",
        },
        {
          indicator: "PM2.5浓度",
          level: "high",
          createTime: "2024-03-15 10:15",
          id: "qszJdZ",
          region: "华北工业区",
          status: "processing",
        },
        {
          indicator: "土壤重金属",
          level: "low",
          createTime: "2024-03-14 16:45",
          id: "OQYCyX",
          region: "南部农田",
          status: "resolved",
        },
        {
          indicator: "水体富营养化",
          level: "medium",
          createTime: "2024-03-14 09:20",
          id: "UomEtw",
          region: "西湖景区",
          status: "pending",
        },
        {
          indicator: "森林覆盖率",
          level: "low",
          createTime: "2024-03-13 13:00",
          id: "aHczjZ",
          region: "西部山区",
          status: "processing",
        },
      ],
      table3TableRow: {},
      table3PageNumber: 1,
      table3PageSize: 10,
      table3Total: 5,
      table3Selected: [],
      table3SortField: "",
      table3SortType: "",
      table3CustomData: {
        level: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "高级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "high",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "中级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "medium",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "低级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "low",
            },
          ],
        },
        status: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "待处理",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "pending",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "处理中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "processing",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已解决",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "resolved",
            },
          ],
        },
      },
      table2List: [
        {
          endDate: "2024-12-31",
          name: "东湖生态修复工程",
          id: "McWpxq",
          region: "华东地区",
          startDate: "2024-01-15",
          status: "ongoing",
        },
        {
          endDate: "2024-05-31",
          name: "黄河流域治理项目",
          id: "UaCvEM",
          region: "华北地区",
          startDate: "2023-06-01",
          status: "completed",
        },
        {
          endDate: "2025-02-28",
          name: "南方湿地保护计划",
          id: "icWZaL",
          region: "华南地区",
          startDate: "2024-03-01",
          status: "ongoing",
        },
        {
          endDate: "2024-08-31",
          name: "西北荒漠化防治",
          id: "MGdnih",
          region: "西南地区",
          startDate: "2023-09-01",
          status: "paused",
        },
        {
          endDate: "2024-11-30",
          name: "长江生态廊道建设",
          id: "qsmTnV",
          region: "华东地区",
          startDate: "2024-02-01",
          status: "ongoing",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 10,
      table2Total: 5,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      table2CustomData: {
        status: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "进行中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "ongoing",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已完成",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "completed",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "暂停",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "paused",
            },
          ],
        },
      },
      table1List: [
        {
          threshold: "6.5-8.5",
          name: "水质pH值",
          id: "SIAaqg",
          category: "水质指标",
          value: "7.2",
          status: "normal",
        },
        {
          threshold: ">5.0",
          name: "溶解氧",
          id: "mBTOnR",
          category: "水质指标",
          value: "5.8",
          status: "normal",
        },
        {
          threshold: "<1.0",
          name: "氨氮含量",
          id: "iVeSvT",
          category: "水质指标",
          value: "0.8",
          status: "warning",
        },
        {
          threshold: ">2.0%",
          name: "土壤有机质",
          id: "kUChqL",
          category: "土壤指标",
          value: "2.1%",
          status: "normal",
        },
        {
          threshold: "<35",
          name: "PM2.5浓度",
          id: "fwsuen",
          category: "空气质量",
          value: "35",
          status: "normal",
        },
        {
          threshold: ">0.6",
          name: "生物多样性指数",
          id: "fHSdcy",
          category: "生物多样性",
          value: "0.65",
          status: "normal",
        },
        {
          threshold: "20-25",
          name: "水温",
          category: "水质指标",
          value: "22",
          status: "正常",
        },
        {
          threshold: "0-35",
          name: "PM2.5浓度",
          category: "空气指标",
          value: "35",
          status: "良好",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 8,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        status: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "正常",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "normal",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "预警",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "warning",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "危险",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "danger",
            },
          ],
        },
      },
    };
  },
  created() {},
  watch: {
    dialog1Flag(val) {
      if (!val) {
        this.$refs.form_1.resetFields();
      }
    },
    dialog2Flag(val) {
      if (!val) {
        this.$refs.form_2.resetFields();
      }
    },
  },
  mounted() {},
  methods: {
    table1Select(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1SelectAll(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1Mounted() {},

    table2Select(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2SelectAll(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2Mounted() {},

    table3Select(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3SelectAll(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3Mounted() {},
  },
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .normal_1 {
    padding: 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .card_1 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 55px;
    }
    .flex_1 {
      flex-wrap: nowrap;
      flex-direction: column;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: 100%;
      .flex_4 {
        margin: 0px 0px 20px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 20px;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .flex_5 {
          padding: 20px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_1 {
            margin-right: 15px;
            width: 50px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 50px;
          }
          .normal_2 {
            box-sizing: border-box;
            .text_3 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: block;
            }
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
        }
        .flex_6 {
          padding: 20px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_2 {
            margin-right: 15px;
            width: 50px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 50px;
          }
          .normal_3 {
            box-sizing: border-box;
            .text_5 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: block;
            }
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
        }
        .flex_7 {
          padding: 20px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_3 {
            margin-right: 15px;
            width: 50px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 50px;
          }
          .normal_4 {
            box-sizing: border-box;
            .text_7 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: block;
            }
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
        }
      }
      .flex_8 {
        margin: 0px 0px 20px 0px;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        gap: 15px;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .flex_9 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_9 {
            margin-right: 8px;
            margin: 0px 8px 0px 0px;
            color: #333333;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
          }
          .select_1 {
            width: 150px;
            box-sizing: border-box;
          }
        }
        .flex_10 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_10 {
            margin-right: 8px;
            margin: 0px 8px 0px 0px;
            color: #333333;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
          }
          .select_2 {
            width: 120px;
            box-sizing: border-box;
          }
        }
        .flex_11 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_11 {
            margin-right: 8px;
            margin: 0px 8px 0px 0px;
            color: #333333;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
          }
          .select_3 {
            width: 120px;
            box-sizing: border-box;
          }
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: 0px;
        }
      }
      .normal_5 {
        padding: 20px;
        background-color: #fff;
        box-sizing: border-box;
        border-radius: 8px;
        flex: 1;
        .tabs_1 {
          box-sizing: border-box;
          overflow-y: hidden;
          .normal_6 {
            width: 100%;
            padding: 15px;
            box-sizing: border-box;
            .table_1 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
              height: 650px;
            }
          }
          .normal_7 {
            width: 100%;
            padding: 15px;
            box-sizing: border-box;
            .table_2 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
          .normal_8 {
            width: 100%;
            padding: 15px;
            box-sizing: border-box;
            .table_3 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
        }
      }
    }
  }
}
.dialog_1 {
  width: 600px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .input_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_range_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 600px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .textarea_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_3 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 800px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .normal_9 {
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
    .text_12 {
      margin: 0px 0px 10px 0px;
      color: #333333;
      display: block;
      box-sizing: border-box;
      font-size: 14px;
      margin-bottom: 10px;
      font-weight: bold;
    }
    .custom_1 {
      width: 100%;
      box-sizing: border-box;
      height: 300px;
    }
  }
}
</style>
