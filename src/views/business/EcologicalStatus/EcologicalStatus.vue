<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="生态状况"
        headerColor="#000"
        :headerShow="true"
      >
      </card-component>
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <image-component
            id="image_1"
            ref="image_1"
            class="image_1"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="生态空间总面积"
            />
            <normal-component id="normal_5" ref="normal_5" class="normal_5">
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="12,456"
              />
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="km²"
              />
            </normal-component>
          </normal-component>
        </flex-component>
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_6" ref="normal_6" class="normal_6">
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text="植被覆盖度"
            />
            <normal-component id="normal_7" ref="normal_7" class="normal_7">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="68.5"
              />
              <text-component
                id="text_9"
                ref="text_9"
                class="text_9"
                text="%"
              />
            </normal-component>
          </normal-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_8" ref="normal_8" class="normal_8">
            <text-component
              id="text_10"
              ref="text_10"
              class="text_10"
              text="优良水体比例"
            />
            <normal-component id="normal_9" ref="normal_9" class="normal_9">
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="82.3"
              />
              <text-component
                id="text_12"
                ref="text_12"
                class="text_12"
                text="%"
              />
            </normal-component>
          </normal-component>
        </flex-component>
      </flex-component>
      <normal-component id="normal_10" ref="normal_10" class="normal_10">
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <text-component
              id="text_13"
              ref="text_13"
              class="text_13"
              text="评估区域："
            />
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              placeholder="请选择区域"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </flex-component>
          <flex-component id="flex_8" ref="flex_8" class="flex_8">
            <text-component
              id="text_14"
              ref="text_14"
              class="text_14"
              text="时间节点："
            />
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              placeholder="请选择时间"
              :compReadonly="false"
              v-model="modelOption.select_2"
              :optionItem="select2OptionItemsList"
            />
          </flex-component>
          <flex-component id="flex_9" ref="flex_9" class="flex_9">
            <text-component
              id="text_15"
              ref="text_15"
              class="text_15"
              text="生态类型："
            />
            <select-component
              ref="select_3"
              id="select_3"
              class="select_3"
              placeholder="请选择类型"
              :compReadonly="false"
              v-model="modelOption.select_3"
              :optionItem="select3OptionItemsList"
            />
          </flex-component>
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            buttonText="生成评估报告"
          />
        </flex-component>
      </normal-component>
      <flex-component id="flex_10" ref="flex_10" class="flex_10">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="生态空间分布"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_11" ref="normal_11" class="normal_11">
            <map-component
              id="map_1"
              class="map_1"
              ref="map_1"
              :mapAttribute="map1Mapattribute"
              :baseLayer="map1BaseLayer"
            />
          </normal-component>
        </card-component>
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="监测站点数据"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_12" ref="normal_12" class="normal_12">
            <normal-component id="normal_13" ref="normal_13" class="normal_13">
              <flex-component id="flex_11" ref="flex_11" class="flex_11">
                <avatar-component
                  id="avatar_1"
                  class="avatar_1"
                  type="picture"
                  fit="cover"
                  typeValue="8290554823573539.png"
                />
                <text-component
                  id="text_16"
                  ref="text_16"
                  class="text_16"
                  text="监测站点A"
                />
                <tag-component
                  id="tag_1"
                  ref="tag_1"
                  class="tag_1"
                  type="success"
                  tagText="正常"
                />
              </flex-component>
              <flex-component id="flex_12" ref="flex_12" class="flex_12">
                <text-component
                  id="text_17"
                  ref="text_17"
                  class="text_17"
                  text="空气质量："
                />
                <text-component
                  id="text_18"
                  ref="text_18"
                  class="text_18"
                  text="优"
                />
              </flex-component>
              <flex-component id="flex_13" ref="flex_13" class="flex_13">
                <text-component
                  id="text_19"
                  ref="text_19"
                  class="text_19"
                  text="水质等级："
                />
                <text-component
                  id="text_20"
                  ref="text_20"
                  class="text_20"
                  text="II类"
                />
              </flex-component>
              <flex-component id="flex_14" ref="flex_14" class="flex_14">
                <text-component
                  id="text_21"
                  ref="text_21"
                  class="text_21"
                  text="更新时间："
                />
                <text-component
                  id="text_22"
                  ref="text_22"
                  class="text_22"
                  text="2024-03-15 14:30"
                />
              </flex-component>
            </normal-component>
            <normal-component id="normal_14" ref="normal_14" class="normal_14">
              <flex-component id="flex_15" ref="flex_15" class="flex_15">
                <avatar-component
                  id="avatar_2"
                  class="avatar_2"
                  type="picture"
                  fit="cover"
                  typeValue="8290554823573539.png"
                />
                <text-component
                  id="text_23"
                  ref="text_23"
                  class="text_23"
                  text="监测站点B"
                />
                <tag-component
                  id="tag_2"
                  ref="tag_2"
                  class="tag_2"
                  type="danger"
                  tagText="异常"
                />
              </flex-component>
              <flex-component id="flex_16" ref="flex_16" class="flex_16">
                <text-component
                  id="text_24"
                  ref="text_24"
                  class="text_24"
                  text="空气质量："
                />
                <text-component
                  id="text_25"
                  ref="text_25"
                  class="text_25"
                  text="轻度污染"
                />
              </flex-component>
              <flex-component id="flex_17" ref="flex_17" class="flex_17">
                <text-component
                  id="text_26"
                  ref="text_26"
                  class="text_26"
                  text="水质等级："
                />
                <text-component
                  id="text_27"
                  ref="text_27"
                  class="text_27"
                  text="III类"
                />
              </flex-component>
              <flex-component id="flex_18" ref="flex_18" class="flex_18">
                <text-component
                  id="text_28"
                  ref="text_28"
                  class="text_28"
                  text="更新时间："
                />
                <text-component
                  id="text_29"
                  ref="text_29"
                  class="text_29"
                  text="2024-03-10 09:15"
                />
              </flex-component>
            </normal-component>
            <normal-component id="normal_15" ref="normal_15" class="normal_15">
              <flex-component id="flex_19" ref="flex_19" class="flex_19">
                <avatar-component
                  id="avatar_3"
                  class="avatar_3"
                  type="picture"
                  fit="cover"
                  typeValue="8290554823573539.png"
                />
                <text-component
                  id="text_30"
                  ref="text_30"
                  class="text_30"
                  text="监测站点C"
                />
                <tag-component
                  id="tag_3"
                  ref="tag_3"
                  class="tag_3"
                  type="success"
                  tagText="正常"
                />
              </flex-component>
              <flex-component id="flex_20" ref="flex_20" class="flex_20">
                <text-component
                  id="text_31"
                  ref="text_31"
                  class="text_31"
                  text="空气质量："
                />
                <text-component
                  id="text_32"
                  ref="text_32"
                  class="text_32"
                  text="良"
                />
              </flex-component>
              <flex-component id="flex_21" ref="flex_21" class="flex_21">
                <text-component
                  id="text_33"
                  ref="text_33"
                  class="text_33"
                  text="水质等级："
                />
                <text-component
                  id="text_34"
                  ref="text_34"
                  class="text_34"
                  text="I类"
                />
              </flex-component>
              <flex-component id="flex_22" ref="flex_22" class="flex_22">
                <text-component
                  id="text_35"
                  ref="text_35"
                  class="text_35"
                  text="更新时间："
                />
                <text-component
                  id="text_36"
                  ref="text_36"
                  class="text_36"
                  text="2024-03-15 16:45"
                />
              </flex-component>
            </normal-component>
            <normal-component id="normal_16" ref="normal_16" class="normal_16">
              <flex-component id="flex_23" ref="flex_23" class="flex_23">
                <avatar-component
                  id="avatar_4"
                  class="avatar_4"
                  type="picture"
                  fit="cover"
                  typeValue="8290554823573539.png"
                />
                <text-component
                  id="text_37"
                  ref="text_37"
                  class="text_37"
                  text="监测站点D"
                />
                <tag-component
                  id="tag_4"
                  ref="tag_4"
                  class="tag_4"
                  type="success"
                  tagText="正常"
                />
              </flex-component>
              <flex-component id="flex_24" ref="flex_24" class="flex_24">
                <text-component
                  id="text_38"
                  ref="text_38"
                  class="text_38"
                  text="空气质量："
                />
                <text-component
                  id="text_39"
                  ref="text_39"
                  class="text_39"
                  text="优"
                />
              </flex-component>
              <flex-component id="flex_25" ref="flex_25" class="flex_25">
                <text-component
                  id="text_40"
                  ref="text_40"
                  class="text_40"
                  text="水质等级："
                />
                <text-component
                  id="text_41"
                  ref="text_41"
                  class="text_41"
                  text="II类"
                />
              </flex-component>
              <flex-component id="flex_26" ref="flex_26" class="flex_26">
                <text-component
                  id="text_42"
                  ref="text_42"
                  class="text_42"
                  text="更新时间："
                />
                <text-component
                  id="text_43"
                  ref="text_43"
                  class="text_43"
                  text="2024-03-15 13:20"
                />
              </flex-component>
            </normal-component>
          </normal-component>
        </card-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="800px"
        title="监测点详情"
        v-model:dialogVisible="dialog1Flag"
      >
        <normal-component id="normal_17" ref="normal_17" class="normal_17">
          <custom-1 class="custom_1" />
        </normal-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./EcologicalStatus";
import mixinConfig from "./EcologicalStatusConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "EcologicalStatus",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_3: "",
        select_2: "",
        select_1: "",
      },
      dialog1Flag: false,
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
  watch: {},
  mounted() {},
  methods: {},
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
    .flex_2 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .flex_3 {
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
        .normal_4 {
          box-sizing: border-box;
          .text_4 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
          .normal_5 {
            margin: 4px 0px 0px 0px;
            box-sizing: border-box;
            margin-top: 4px;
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
      .flex_4 {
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
        .normal_6 {
          box-sizing: border-box;
          .text_7 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
          .normal_7 {
            margin: 4px 0px 0px 0px;
            box-sizing: border-box;
            margin-top: 4px;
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
      .flex_5 {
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
        .normal_8 {
          box-sizing: border-box;
          .text_10 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
          .normal_9 {
            margin: 4px 0px 0px 0px;
            box-sizing: border-box;
            margin-top: 4px;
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
    .normal_10 {
      padding: 16px;
      margin: 0px 0px 20px 0px;
      border-radius: 8px;
      background: #f8fafc;
      box-sizing: border-box;
      margin-bottom: 20px;
      .flex_6 {
        align-items: center;
        flex-wrap: wrap;
        display: flex;
        gap: 16px;
        box-sizing: border-box;
        justify-content: flex-start;
        .flex_7 {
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
        .flex_8 {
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
        .flex_9 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_15 {
            margin-right: 8px;
            margin: 0px 8px 0px 0px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
          }
          .select_3 {
            width: 180px;
            box-sizing: border-box;
          }
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: 0px;
        }
      }
    }
    .flex_10 {
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      .card_1 {
        overflow-x: hidden;
        box-sizing: border-box;
        overflow-y: hidden;
        flex: 1;
        height: 650px;
        .normal_11 {
          width: 100%;
          box-sizing: border-box;
          height: 100%;
          .map_1 {
            width: 100%;
            box-sizing: border-box;
            position: relative;
            height: 100%;
          }
        }
      }
      .card_2 {
        width: 400px;
        overflow-x: hidden;
        box-sizing: border-box;
        overflow-y: hidden;
        height: 650px;
        .normal_12 {
          width: 100%;
          box-sizing: border-box;
          overflow-y: auto;
          height: 100%;
          .normal_13 {
            padding: 12px;
            box-sizing: border-box;
            border-bottom: 1px solid #ebeef5;
            .flex_11 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .avatar_1 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
              }
              .text_16 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .tag_1 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                display: inline-flex;
                margin-left: 8px;
              }
            }
            .flex_12 {
              margin: 0px 0px 4px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: space-between;
              .text_17 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_18 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_13 {
              margin: 0px 0px 4px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: space-between;
              .text_19 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_20 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_14 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .text_21 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_22 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
          }
          .normal_14 {
            padding: 12px;
            box-sizing: border-box;
            border-bottom: 1px solid #ebeef5;
            .flex_15 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .avatar_2 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
              }
              .text_23 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .tag_2 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                display: inline-flex;
                margin-left: 8px;
              }
            }
            .flex_16 {
              margin: 0px 0px 4px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: space-between;
              .text_24 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_25 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_17 {
              margin: 0px 0px 4px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: space-between;
              .text_26 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_27 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_18 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .text_28 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_29 {
                font-size: 14px;
                box-sizing: border-box;
                color: #f56c6c;
                display: flex;
              }
            }
          }
          .normal_15 {
            padding: 12px;
            box-sizing: border-box;
            border-bottom: 1px solid #ebeef5;
            .flex_19 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .avatar_3 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
              }
              .text_30 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .tag_3 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                display: inline-flex;
                margin-left: 8px;
              }
            }
            .flex_20 {
              margin: 0px 0px 4px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: space-between;
              .text_31 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_32 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_21 {
              margin: 0px 0px 4px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: space-between;
              .text_33 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_34 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_22 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .text_35 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_36 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
          }
          .normal_16 {
            padding: 12px;
            box-sizing: border-box;
            .flex_23 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .avatar_4 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
              }
              .text_37 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .tag_4 {
                margin: 0px 0px 0px 8px;
                box-sizing: border-box;
                display: inline-flex;
                margin-left: 8px;
              }
            }
            .flex_24 {
              margin: 0px 0px 4px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: space-between;
              .text_38 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_39 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_25 {
              margin: 0px 0px 4px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: space-between;
              .text_40 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_41 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_26 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .text_42 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_43 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
          }
        }
      }
    }
  }
}
.dialog_1 {
  width: 800px;
  box-sizing: border-box;
  .normal_17 {
    width: 100%;
    box-sizing: border-box;
    height: 400px;
    .custom_1 {
      width: 100%;
      box-sizing: border-box;
      height: 100%;
    }
  }
}
</style>
