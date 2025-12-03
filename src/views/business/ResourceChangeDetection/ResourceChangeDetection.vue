<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="资源变化检测"
          headerColor="#000"
          :headerShow="true"
        >
        </card-component>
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
                text="本期新增图斑"
              />
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="328"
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
                text="待审核图斑"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_7"
                  ref="text_7"
                  class="text_7"
                  text="156"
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
                text="已确认违法图斑"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="42"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </flex-component>
        <div id="search_1" class="search_1 search-render-box">
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 时间范围 </span>
            <date-range-picker-component
              ref="date_range_picker_1"
              id="date_range_picker_1"
              class="date_range_picker_1"
              style="width: 250px"
              :editable="true"
              v-model:value="modelOption.date_range_picker_1"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 区域 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 200px"
              placeholder="请选择区域"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 75px"> 变化类型 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 200px"
              placeholder="请选择变化类型"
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
          <normal-component id="normal_8" ref="normal_8" class="normal_8">
            <text-component
              id="text_10"
              ref="text_10"
              class="text_10"
              text="图斑空间分布"
            />
            <map-component
              id="map_1"
              class="map_1"
              ref="map_1"
              :mapAttribute="map1Mapattribute"
              :baseLayer="map1BaseLayer"
            />
          </normal-component>
          <flex-component id="flex_9" ref="flex_9" class="flex_9">
            <text-component
              id="text_11"
              ref="text_11"
              class="text_11"
              text="图斑信息列表"
            />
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
                max-height="670"
              >
                <!-- 表格列 -->
                <el-table-column
                  prop="id"
                  label="图斑ID"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="location"
                  label="位置"
                  width=""
                  minWidth="150"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="area"
                  label="变化面积(亩)"
                  width=""
                  minWidth="120"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="type"
                  label="变化类型"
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
                      :configObject="table1CustomData.type.configData"
                      :filterArray="table1CustomData.type.filterData"
                      :columnValue="scope.row.type"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="status"
                  label="审核状态"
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
                  width="186"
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
                      <button-component
                        icon=""
                        type="success"
                        :style="{ 'margin-left': '10px' }"
                        plain
                        compSize="default"
                        buttonText="标注"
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
          </flex-component>
        </flex-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="人工标注"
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
              label="图斑ID"
              prop="input_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入图斑ID',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入图斑ID"
                  v-model="modelOption.input_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="实际变化类型"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择变化类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择变化类型"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_1"
              id="radio_1"
              class="radio_1"
              label-width="140px"
              label="审核结果"
              prop="radio_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择审核结果',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <radio-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  v-model="modelOption.radio_1"
                  :optionItem="radio1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="备注说明"
              prop="textarea_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入备注说明"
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
        width="800px"
        title="图斑详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog2Flag"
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
            text="前后对比影像"
          />
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <normal-component id="normal_10" ref="normal_10" class="normal_10">
              <text-component
                id="text_13"
                ref="text_13"
                class="text_13"
                text="变化前影像"
              />
              <image-component
                id="image_4"
                ref="image_4"
                class="image_4"
                fit=""
                src="8321892985339938.jpg"
              />
            </normal-component>
            <normal-component id="normal_11" ref="normal_11" class="normal_11">
              <text-component
                id="text_14"
                ref="text_14"
                class="text_14"
                text="变化后影像"
              />
              <image-component
                id="image_5"
                ref="image_5"
                class="image_5"
                fit=""
                src="8321892920328226.webp"
              />
            </normal-component>
          </flex-component>
        </normal-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./ResourceChangeDetection";
import mixinConfig from "./ResourceChangeDetectionConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "ResourceChangeDetection",
  components: {},
  data() {
    return {
      modelOption: {
        radio_1: "",
        select_3: "",
        input_1: "",
        select_2: "",
        select_1: "",
        textarea_1: "",
        date_range_picker_1: "",
      },
      dialog2Flag: false,
      descriptions1DescriptionsData: {
        BianHuaLeiXing4: "耕地减少",
        TuBanID1: "TB20240315001",
        FaXianShiJian5: "2024-03-15",
        ShenHeZhuangTai6: "待审核",
        SuoZaiQuYu2: "北京市海淀区",
        BianHuaMianJi3: "15.6亩",
      },
      dialog1Flag: false,
      table1List: [
        {
          area: "15.6",
          type: "farmland",
          location: "北京市海淀区",
          id: "xngSFY",
          status: "pending",
        },
        {
          area: "23.4",
          type: "construction",
          location: "上海市浦东新区",
          id: "QuHySW",
          status: "approved",
        },
        {
          area: "8.9",
          type: "forest",
          location: "广州市天河区",
          id: "pIAiOa",
          status: "illegal",
        },
        {
          area: "12.3",
          type: "water",
          location: "深圳市南山区",
          id: "vQUqYC",
          status: "pending",
        },
        {
          area: "18.7",
          type: "farmland",
          location: "杭州市西湖区",
          id: "wZJWqj",
          status: "approved",
        },
        {
          area: "20.5",
          type: "construction",
          location: "上海市浦东新区",
          id: "a1b2c3",
          status: "approved",
        },
        {
          area: "30.2",
          type: "forest",
          location: "广州市天河区",
          id: "d4e5f6",
          status: "approved",
        },
        {
          area: "18.7",
          type: "construction",
          location: "杭州市西湖区",
          id: "d4e5f6",
          status: "approved",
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
        type: {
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
              tagName: "耕地减少",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "farmland",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "林地减少",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "forest",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "建设用地增加",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "construction",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "水域变化",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "water",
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
              tagName: "待审核",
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
              tagName: "已确认",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "approved",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已确认违法",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "illegal",
            },
          ],
        },
      },
      map1BaseLayer: {
        terrainNoteUrl:
          "http://t1.tianditu.gov.cn/cta_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseLayerName: "vec",
        terrainBaseUrl:
          "http://t1.tianditu.gov.cn/ter_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorNoteLayerName: "cva",
        imageBaseLayerName: "img",
        imageNoteUrl:
          "http://t1.tianditu.gov.cn/cia_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseUrl:
          "http://t1.tianditu.gov.cn/vec_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        imageNoteLayerName: "cia",
        terrainNoteLayerName: "cta",
        imageBaseUrl:
          "http://t1.tianditu.gov.cn/img_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainBaseLayerName: "ter",
        vectorNoteUrl:
          "http://t1.tianditu.gov.cn/cva_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
      },
      map1Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        defaultZoom: 10,
        maxZoom: 22,
        baseLayerSource: "mapWorld",
        toolBarAttr: {
          area: true,
          length: true,
          draw: true,
          right: 1,
          fullscreen: true,
          top: 5,
          position: true,
        },
        zoomAttr: {
          show: true,
          right: 1,
          top: 60,
        },
        minZoom: 2,
        suffix: "",
        showBaseLayer: true,
        staticImgUrl: "",
        scaleAttr: {
          bottom: 3,
          show: true,
          left: 35,
        },
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        defaultCenterPoint: "114.300894,30.594360",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        projection: "EPSG:4490",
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
    .flex_1 {
      flex-wrap: nowrap;
      flex-direction: column;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: 100%;
      .card_1 {
        margin: 0px 0px 20px 0px;
        box-sizing: border-box;
        margin-bottom: 20px;
        height: 55px;
      }
      .flex_4 {
        margin: 0px 0px 20px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 20px;
        width: 100%;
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
            width: 48px;
            margin: 0px 15px 0px 0px;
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
          background: linear-gradient(to bottom, #fef2f2, #fee6e6);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_2 {
            margin-right: 15px;
            width: 48px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 48px;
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
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_3 {
            margin-right: 15px;
            width: 48px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 48px;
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
                color: #303133;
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
        :deep(.date_range_picker_1) {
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
        min-height: 0;
        padding: 0px 0px 0px 0px;
        flex-wrap: nowrap;
        flex: 1;
        display: flex;
        gap: 20px;
        width: 100%;
        box-sizing: border-box;
        justify-content: flex-start;
        .normal_8 {
          padding: 20px;
          background-color: #fff;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 1;
          .text_10 {
            margin: 0px 0px 15px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 16px;
            margin-bottom: 15px;
            font-weight: bold;
          }
          .map_1 {
            overflow-x: hidden;
            overflow-y: hidden;
            width: 100%;
            box-sizing: border-box;
            position: relative;
            height: 630px;
          }
        }
        .flex_9 {
          padding: 20px;
          background-color: #fff;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          flex-direction: column;
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .text_11 {
            margin: 0px 0px 15px 0px;
            color: #303133;
            display: flex;
            box-sizing: border-box;
            font-size: 16px;
            margin-bottom: 15px;
            font-weight: bold;
          }
          .table_1 {
            width: 100%;
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
            flex: 1;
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
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .radio_1 {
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
      font-size: 14px;
      box-sizing: border-box;
      color: #303133;
      font-weight: bold;
      display: flex;
    }
    .flex_10 {
      margin: 10px 0px 0px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      box-sizing: border-box;
      justify-content: flex-start;
      margin-top: 10px;
      .normal_10 {
        flex: 1;
        box-sizing: border-box;
        .text_13 {
          font-size: 14px;
          box-sizing: border-box;
          color: #333333;
          display: flex;
        }
        .image_4 {
          width: 100%;
          margin: 10px 0px 0px 0px;
          box-sizing: border-box;
          margin-top: 10px;
          height: 200px;
        }
      }
      .normal_11 {
        flex: 1;
        box-sizing: border-box;
        .text_14 {
          font-size: 14px;
          box-sizing: border-box;
          color: #333333;
          display: flex;
        }
        .image_5 {
          width: 100%;
          margin: 10px 0px 0px 0px;
          box-sizing: border-box;
          margin-top: 10px;
          height: 200px;
        }
      }
    }
  }
}
</style>
