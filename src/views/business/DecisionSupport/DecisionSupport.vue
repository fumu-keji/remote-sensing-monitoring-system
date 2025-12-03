<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="辅助决策"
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
                text="参与评价区域数"
              />
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="28"
                />
                <text-component
                  id="text_6"
                  ref="text_6"
                  class="text_6"
                  text="个"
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
                id="text_7"
                ref="text_7"
                class="text_7"
                text="平均监管效能分"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_8"
                  ref="text_8"
                  class="text_8"
                  text="85.6"
                />
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="分"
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
                id="text_10"
                ref="text_10"
                class="text_10"
                text="较上周期提升区域数"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_11"
                  ref="text_11"
                  class="text_11"
                  text="15"
                />
                <text-component
                  id="text_12"
                  ref="text_12"
                  class="text_12"
                  text="个"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </flex-component>
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <flex-component id="flex_9" ref="flex_9" class="flex_9">
            <text-component
              id="text_13"
              ref="text_13"
              class="text_13"
              text="评价周期："
            />
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              placeholder="请选择评价周期"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </flex-component>
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <text-component
              id="text_14"
              ref="text_14"
              class="text_14"
              text="评价模型："
            />
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              placeholder="请选择评价模型"
              :compReadonly="false"
              v-model="modelOption.select_2"
              :optionItem="select2OptionItemsList"
            />
          </flex-component>
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            buttonText="生成排名报告"
          />
          <button-component
            id="button_2"
            ref="button_2"
            class="button_2"
            type="success"
            buttonText="配置评价指标"
          />
        </flex-component>
        <flex-component id="flex_11" ref="flex_11" class="flex_11">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="区域监管效能排名"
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
                  prop="rank"
                  label="排名"
                  width="80"
                  minWidth=""
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="region"
                  label="区域"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="score"
                  label="综合得分"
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
                      :configObject="table1CustomData.score.configData"
                      :filterArray="table1CustomData.score.filterData"
                      :columnValue="scope.row.score"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="compliance"
                  label="合规性"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="efficiency"
                  label="效率性"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="effectiveness"
                  label="有效性"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="change"
                  label="较上期变化"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                  <template #default="scope">
                    <component
                      :is="$tableUtils.setTableColumnCompName('tagText')"
                      :style="$tableUtils.setConfigureComponentStyle('center')"
                      :configObject="table1CustomData.change.configData"
                      :filterArray="table1CustomData.change.filterData"
                      :columnValue="scope.row.change"
                    />
                  </template>
                </el-table-column>
                <!-- 操作列 -->
                <el-table-column
                  label="操作"
                  type="operateButton"
                  width="120"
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
                        buttonText="详情"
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
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="区域指标对比分析"
            headerColor="#000"
            :headerShow="true"
          >
            <custom-1 class="custom_1" />
          </card-component>
        </flex-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="800px"
        title="配置评价指标"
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
              ref="checkbox_1"
              id="checkbox_1"
              class="checkbox_1"
              label-width="140px"
              label="评价指标"
              prop="checkbox_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择评价指标',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <checkbox-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :compReadonly="false"
                  v-model:value="modelOption.checkbox_1"
                  :optionItem="checkbox1OptionItemsList"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="900px"
        title="区域详情对比"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog2Flag"
      >
        <flex-component id="flex_12" ref="flex_12" class="flex_12">
          <normal-component id="normal_8" ref="normal_8" class="normal_8">
            <text-component
              id="text_15"
              ref="text_15"
              class="text_15"
              text="选择对比区域："
            />
            <checkbox-component
              ref="checkbox_2"
              id="checkbox_2"
              class="checkbox_2"
              :compReadonly="false"
              v-model:value="modelOption.checkbox_2"
              :optionItem="checkbox2OptionItemsList"
            />
          </normal-component>
        </flex-component>
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="指标对比详情"
          :column="2"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./DecisionSupport";
import mixinConfig from "./DecisionSupportConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "DecisionSupport",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        checkbox_2: "",
        checkbox_1: "",
        select_2: "",
        select_1: "",
      },
      dialog2Flag: false,
      descriptions1DescriptionsData: {
        ChuangXinXingDeFen4: "79.2",
        JiaoShangQiBianHua6: "↑ 5.2分",
        ZongHePaiMing5: "第3名",
        HeGuiXingDeFen1: "92.5",
        XiaoLuXingDeFen2: "88.3",
        YouXiaoXingDeFen3: "85.7",
      },
      dialog1Flag: false,
      table1List: [
        {
          effectiveness: 92,
          efficiency: 90,
          change: 3.2,
          score: 92.5,
          compliance: 95,
          rank: 1,
          id: "CbTpKt",
          region: "北京市",
        },
        {
          effectiveness: 90,
          efficiency: 89,
          change: 2.1,
          score: 90.8,
          compliance: 93,
          rank: 2,
          id: "euFXyV",
          region: "上海市",
        },
        {
          effectiveness: 89,
          efficiency: 88,
          change: 4.5,
          score: 89.3,
          compliance: 91,
          rank: 3,
          id: "LtVREA",
          region: "深圳市",
        },
        {
          effectiveness: 88,
          efficiency: 86,
          change: -1.2,
          score: 87.6,
          compliance: 89,
          rank: 4,
          id: "AIMuWE",
          region: "广州市",
        },
        {
          effectiveness: 86,
          efficiency: 85,
          change: 2.8,
          score: 85.9,
          compliance: 87,
          rank: 5,
          id: "NaTBfV",
          region: "杭州市",
        },
        {
          effectiveness: 84,
          efficiency: 83,
          change: 1.5,
          score: 84.2,
          compliance: 86,
          rank: 6,
          id: "UMOxcQ",
          region: "南京市",
        },
        {
          effectiveness: 82,
          efficiency: 82,
          change: -0.8,
          score: 82.7,
          compliance: 84,
          rank: 7,
          id: "dwHExh",
          region: "成都市",
        },
        {
          effectiveness: 81,
          efficiency: 80,
          change: 3.6,
          score: 81.3,
          compliance: 83,
          rank: 8,
          id: "fICFzr",
          region: "武汉市",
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
        change: {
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
              tagName: "",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "持平",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "0",
            },
          ],
        },
        score: {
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
              tagName: "优秀",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "良好",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "合格",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "待改进",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "",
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
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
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
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_5 {
                font-size: 24px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .text_6 {
                margin: 0px 0px 0px 4px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-left: 4px;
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
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_4 {
            box-sizing: border-box;
            .text_7 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_5 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_8 {
                font-size: 24px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .text_9 {
                margin: 0px 0px 0px 4px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-left: 4px;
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
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_6 {
            box-sizing: border-box;
            .text_10 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_7 {
              margin: 8px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 8px;
              .text_11 {
                font-size: 24px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .text_12 {
                margin: 0px 0px 0px 4px;
                color: #606266;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-left: 4px;
              }
            }
          }
        }
      }
      .flex_8 {
        padding: 16px;
        margin: 0px 0px 20px 0px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: #f8fafc;
        gap: 16px;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .flex_9 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_13 {
            margin-right: 8px;
            margin: 0px 8px 0px 0px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
          }
          .select_1 {
            width: 180px;
            box-sizing: border-box;
          }
        }
        .flex_10 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_14 {
            margin-right: 8px;
            margin: 0px 8px 0px 0px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
          }
          .select_2 {
            width: 180px;
            box-sizing: border-box;
          }
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: auto;
        }
        .button_2 {
          box-sizing: border-box;
          margin-left: 0px;
        }
      }
      .flex_11 {
        flex-wrap: nowrap;
        flex-direction: column;
        flex: 1;
        display: flex;
        gap: 20px;
        box-sizing: border-box;
        justify-content: flex-start;
        .card_1 {
          flex: 1;
          box-sizing: border-box;
          .table_1 {
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
        .card_2 {
          box-sizing: border-box;
          height: 400px;
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
  }
}
.dialog_1 {
  width: 800px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .checkbox_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 900px;
  box-sizing: border-box;
  .flex_12 {
    margin: 0px 0px 20px 0px;
    flex-wrap: nowrap;
    display: flex;
    gap: 20px;
    box-sizing: border-box;
    margin-bottom: 20px;
    justify-content: flex-start;
    .normal_8 {
      flex: 1;
      box-sizing: border-box;
      .text_15 {
        font-size: 14px;
        box-sizing: border-box;
        color: #606266;
        display: flex;
      }
      .checkbox_2 {
        margin: 12px 0px 0px 0px;
        box-sizing: border-box;
        margin-top: 12px;
      }
    }
  }
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
}
</style>
