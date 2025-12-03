<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="执法监督"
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
                id="text_4"
                ref="text_4"
                class="text_4"
                text="本月新增线索"
              />
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="45"
                />
              </normal-component>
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
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="正在处理案件"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_7"
                  ref="text_7"
                  class="text_7"
                  text="18"
                />
              </normal-component>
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
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="超期未结案数"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="3"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </flex-component>
        <div id="search_1" class="search_1 search-render-box">
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 关键词 </span>
            <input-component
              ref="input_1"
              id="input_1"
              class="input_1"
              placeholder="请输入关键词搜索"
              style="width: 250px"
              v-model="modelOption.input_1"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 线索状态 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 250px"
              placeholder="请选择状态"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 线索来源 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 250px"
              placeholder="请选择来源"
              :compReadonly="false"
              v-model="modelOption.select_2"
              :optionItem="select2OptionItemsList"
            />
          </div>
          <div class="search-button-box default">
            <button-component
              compSize="default"
              type="primary"
              icon="Search"
              buttonText="查询"
            />
            <button-component
              :plain="true"
              compSize="default"
              type="default"
              icon="Refresh"
              buttonText="重置"
            />
          </div>
        </div>
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="执法进度可视化"
            headerColor="#000"
            :headerShow="true"
          >
            <flex-component id="flex_9" ref="flex_9" class="flex_9">
              <normal-component id="normal_8" ref="normal_8" class="normal_8">
                <custom-1 class="custom_1" />
              </normal-component>
              <normal-component id="normal_9" ref="normal_9" class="normal_9">
                <custom-2 class="custom_2" />
              </normal-component>
            </flex-component>
          </card-component>
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="线索列表"
            headerColor="#000"
            :headerShow="true"
          >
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
                max-height="400"
              >
                <!-- 表格列 -->
                <el-table-column
                  prop="id"
                  label="线索编号"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="location"
                  label="地块位置"
                  width=""
                  minWidth="180"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="type"
                  label="违法类型"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="source"
                  label="线索来源"
                  width=""
                  minWidth="100"
                  align="center"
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
                      :style="$tableUtils.setConfigureComponentStyle('center')"
                      :configObject="table1CustomData.status.configData"
                      :filterArray="table1CustomData.status.filterData"
                      :columnValue="scope.row.status"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="responsible"
                  label="责任单位"
                  width=""
                  minWidth="150"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="reportDate"
                  label="举报日期"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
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
                        buttonText="处理流程"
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
          </card-component>
        </flex-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="新增线索"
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
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="地块位置"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入地块位置',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入地块位置"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="违法类型"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择违法类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择违法类型"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="举报人姓名"
              prop="input_3"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入举报人姓名"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="联系电话"
              prop="input_4"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入联系电话"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="现场照片"
              prop="file_upload_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-list-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="初步描述"
              prop="textarea_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入初步描述"
                  rows="4"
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
        title="处理流程"
        v-model:dialogVisible="dialog2Flag"
      >
        <steps-component
          id="steps_1"
          class="steps_1"
          :alignCenter="true"
          :simple="true"
          :stepsItem="[
            { icon: 'Document', name: '线索受理', id: 'EomkgV' },
            { icon: 'Search', name: '立案调查', id: 'DWICcU' },
            { icon: 'Setting', name: '处理决定', id: 'RTuekd' },
            { icon: 'Check', name: '结案归档', id: 'WKwMLZ' },
          ]"
        />
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="130px"
              label="当前环节"
              prop="select_4"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择环节"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="130px"
              label="转交单位"
              prop="select_5"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择转交单位"
                  :compReadonly="false"
                  v-model="modelOption.select_5"
                  :optionItem="select5OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="130px"
              label="处理记录"
              prop="textarea_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入处理记录"
                  rows="4"
                  v-model="modelOption.textarea_2"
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
        title="线索详情"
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
        <divider-component
          id="divider_1"
          class="divider_1"
          :style="{
            'background-color': '#969799',
          }"
        />
        <normal-component id="normal_10" ref="normal_10" class="normal_10">
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <normal-component id="normal_11" ref="normal_11" class="normal_11">
            </normal-component>
            <normal-component id="normal_12" ref="normal_12" class="normal_12">
              <text-component
                id="text_10"
                ref="text_10"
                class="text_10"
                text="2024-01-15 10:30"
              />
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="线索受理"
              />
              <normal-component
                id="normal_13"
                ref="normal_13"
                class="normal_13"
              >
                <text-component
                  id="text_12"
                  ref="text_12"
                  class="text_12"
                  text="受理人：李警官 | 备注：已接收群众举报线索，开始初步核实"
                />
              </normal-component>
            </normal-component>
          </flex-component>
          <flex-component id="flex_11" ref="flex_11" class="flex_11">
            <normal-component id="normal_14" ref="normal_14" class="normal_14">
            </normal-component>
            <normal-component id="normal_15" ref="normal_15" class="normal_15">
              <text-component
                id="text_13"
                ref="text_13"
                class="text_13"
                text="2024-01-16 14:20"
              />
              <text-component
                id="text_14"
                ref="text_14"
                class="text_14"
                text="立案调查"
              />
              <normal-component
                id="normal_16"
                ref="normal_16"
                class="normal_16"
              >
                <text-component
                  id="text_15"
                  ref="text_15"
                  class="text_15"
                  text="调查员：王警官 | 备注：现场勘查完成，确认违法事实"
                />
              </normal-component>
            </normal-component>
          </flex-component>
          <flex-component id="flex_12" ref="flex_12" class="flex_12">
            <normal-component id="normal_17" ref="normal_17" class="normal_17">
            </normal-component>
            <normal-component id="normal_18" ref="normal_18" class="normal_18">
              <text-component
                id="text_16"
                ref="text_16"
                class="text_16"
                text="2024-01-18 09:15"
              />
              <text-component
                id="text_17"
                ref="text_17"
                class="text_17"
                text="处理决定"
              />
              <normal-component
                id="normal_19"
                ref="normal_19"
                class="normal_19"
              >
                <text-component
                  id="text_18"
                  ref="text_18"
                  class="text_18"
                  text="处理人：赵队长 | 备注：下达整改通知书，限期拆除"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </normal-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./LawEnforcementSupervision";
import mixinConfig from "./LawEnforcementSupervisionConfig";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "LawEnforcementSupervision",
  components: {
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        file_upload_1: "[]",
        select_4: "",
        select_3: "",
        select_5: "",
        input_1: "",
        input_2: "",
        input_3: "",
        select_2: "",
        input_4: "",
        select_1: "",
        textarea_1: "",
        textarea_2: "",
      },
      dialog3Flag: false,
      descriptions1DescriptionsData: {
        XianSuoLaiYuan4: "群众举报",
        ZeRenDanWei6: "执法一队",
        JuBaoRiQi7: "2024-01-15",
        XianSuoBianHao1: "XZ202401001",
        DiKuaiWeiZhi2: "东城区建国门外大街12号",
        JuBaoRen8: "张先生",
        ChuLiZhuangTai5: "处理中",
        WeiFaLeiXing3: "违法建设",
      },
      dialog2Flag: false,
      dialog1Flag: false,
      table1List: [
        {
          source: "群众举报",
          type: "违法建设",
          reportDate: "2024-01-15",
          responsible: "执法一队",
          location: "东城区建国门外大街12号",
          id: "FkbBTp",
          status: "processing",
        },
        {
          source: "巡查发现",
          type: "非法占地",
          reportDate: "2024-01-16",
          responsible: "执法二队",
          location: "西城区金融街8号",
          id: "ytzZlF",
          status: "pending",
        },
        {
          source: "卫星遥感",
          type: "破坏耕地",
          reportDate: "2024-01-10",
          responsible: "执法三队",
          location: "朝阳区三里屯路19号",
          id: "bSVBFf",
          status: "completed",
        },
        {
          source: "上级交办",
          type: "违法建设",
          reportDate: "2024-01-05",
          responsible: "执法一队",
          location: "海淀区中关村大街1号",
          id: "Pysiqt",
          status: "overdue",
        },
        {
          source: "群众举报",
          type: "盗采矿产",
          reportDate: "2024-01-17",
          responsible: "执法二队",
          location: "丰台区南三环西路16号",
          id: "eHzyix",
          status: "processing",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 5,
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
              tagName: "已结案",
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
              tagName: "超期",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "overdue",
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
    .card_3 {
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
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_3 {
              margin: 5px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 5px;
              .text_5 {
                font-size: 24px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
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
          .normal_4 {
            box-sizing: border-box;
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_5 {
              margin: 5px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 5px;
              .text_7 {
                font-size: 24px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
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
          .normal_6 {
            box-sizing: border-box;
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_7 {
              margin: 5px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 5px;
              .text_9 {
                font-size: 24px;
                box-sizing: border-box;
                color: #f56c6c;
                font-weight: bold;
                display: flex;
              }
            }
          }
        }
      }
      .search_1 {
        padding: 15px 15px 0px 0px;
        background-color: #fff;
        margin: 0px 0px 20px 0px;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 20px;
        .input_1 {
          box-sizing: border-box;
        }
        .select_1 {
          box-sizing: border-box;
        }
        .select_2 {
          box-sizing: border-box;
        }
      }
      .flex_8 {
        flex-wrap: nowrap;
        flex-direction: column;
        flex: 1;
        display: flex;
        gap: 20px;
        box-sizing: border-box;
        justify-content: flex-start;
        .card_1 {
          width: 100%;
          box-sizing: border-box;
          .flex_9 {
            flex-wrap: nowrap;
            display: flex;
            gap: 20px;
            box-sizing: border-box;
            justify-content: flex-start;
            height: 300px;
            .normal_8 {
              box-sizing: border-box;
              flex: 1;
              height: 100%;
              .custom_1 {
                width: 100%;
                box-sizing: border-box;
                height: 100%;
              }
            }
            .normal_9 {
              box-sizing: border-box;
              flex: 1;
              height: 100%;
              .custom_2 {
                width: 100%;
                box-sizing: border-box;
                height: 100%;
              }
            }
          }
        }
        .card_2 {
          width: 100%;
          box-sizing: border-box;
          flex: 1;
          .table_1 {
            width: 100%;
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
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
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_1 {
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
  .steps_1 {
    padding: 0px 0px 0px 0px;
    margin: 0px 0px 30px 0px;
    box-sizing: border-box;
    margin-bottom: 30px;
  }
  .form_2 {
    box-sizing: border-box;
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_2 {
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
  .divider_1 {
    width: 100%;
    margin: 24px 0px 24px 0px;
    box-sizing: border-box;
    height: 1px;
  }
  .normal_10 {
    padding: 0 20px;
    box-sizing: border-box;
    .flex_10 {
      margin: 0px 0px 20px 0px;
      align-items: flex-start;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .normal_11 {
        margin-right: 10px;
        margin: 6px 10px 0px 0px;
        border-radius: 50%;
        background: #409eff;
        width: 8px;
        box-sizing: border-box;
        margin-top: 6px;
        height: 8px;
      }
      .normal_12 {
        flex: 1;
        box-sizing: border-box;
        .text_10 {
          font-size: 14px;
          box-sizing: border-box;
          color: #303133;
          font-weight: bold;
          display: flex;
        }
        .text_11 {
          margin: 0px 0px 0px 20px;
          color: #606266;
          display: flex;
          font-size: 14px;
          box-sizing: border-box;
          margin-left: 20px;
        }
        .normal_13 {
          margin: 5px 0px 0px 0px;
          box-sizing: border-box;
          margin-top: 5px;
          .text_12 {
            font-size: 14px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
        }
      }
    }
    .flex_11 {
      margin: 0px 0px 20px 0px;
      align-items: flex-start;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .normal_14 {
        margin-right: 10px;
        margin: 6px 10px 0px 0px;
        border-radius: 50%;
        background: #67c23a;
        width: 8px;
        box-sizing: border-box;
        margin-top: 6px;
        height: 8px;
      }
      .normal_15 {
        flex: 1;
        box-sizing: border-box;
        .text_13 {
          font-size: 14px;
          box-sizing: border-box;
          color: #303133;
          font-weight: bold;
          display: flex;
        }
        .text_14 {
          margin: 0px 0px 0px 20px;
          color: #606266;
          display: flex;
          font-size: 14px;
          box-sizing: border-box;
          margin-left: 20px;
        }
        .normal_16 {
          margin: 5px 0px 0px 0px;
          box-sizing: border-box;
          margin-top: 5px;
          .text_15 {
            font-size: 14px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
        }
      }
    }
    .flex_12 {
      box-sizing: border-box;
      align-items: flex-start;
      flex-wrap: nowrap;
      justify-content: flex-start;
      display: flex;
      .normal_17 {
        margin-right: 10px;
        margin: 6px 10px 0px 0px;
        border-radius: 50%;
        background: #e6a23c;
        width: 8px;
        box-sizing: border-box;
        margin-top: 6px;
        height: 8px;
      }
      .normal_18 {
        flex: 1;
        box-sizing: border-box;
        .text_16 {
          font-size: 14px;
          box-sizing: border-box;
          color: #303133;
          font-weight: bold;
          display: flex;
        }
        .text_17 {
          margin: 0px 0px 0px 20px;
          color: #606266;
          display: flex;
          font-size: 14px;
          box-sizing: border-box;
          margin-left: 20px;
        }
        .normal_19 {
          margin: 5px 0px 0px 0px;
          box-sizing: border-box;
          margin-top: 5px;
          .text_18 {
            font-size: 14px;
            box-sizing: border-box;
            color: #909399;
            display: flex;
          }
        }
      }
    }
  }
}
</style>
