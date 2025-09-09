(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    // AMD. Register as an anonymous module.
    define(['exports', 'echarts'], factory);
  } else if (typeof exports === 'object' && typeof exports.nodeName !== 'string') {
    // CommonJS
    factory(exports, require('echarts'));
  } else {
    // Browser globals
    factory({}, root.echarts);
  }
}(this, function (exports, echarts) {
  var log = function (msg) {
    if (typeof console !== 'undefined') {
      console && console.error && console.error(msg);
    }
  };
  if (!echarts) {
    log('ECharts is not Loaded');
    return;
  }
  echarts.registerTheme('theme-dark', {
    "color": [
      "#5470c6",
      "#91cc75",
      "#fac858",
      "#ee6666",
      "#73c0de",
      "#3ba272",
      "#fc8452",
      "#9a60b4",
      "#ea7ccc"
    ],
    "backgroundColor": "rgba(26,32,44,1)",
    "textStyle": {},
    "title": {
      "textStyle": {
        "color": "#f7fafc"
      },
      "subtextStyle": {
        "color": "#f7fafc"
      }
    },
    "line": {
      "itemStyle": {
        "borderWidth": 1
      },
      "lineStyle": {
        "width": 2
      },
      "symbolSize": 4,
      "symbol": "emptyCircle",
      "smooth": false
    },
    "radar": {
      "itemStyle": {
        "borderWidth": 1
      },
      "lineStyle": {
        "width": 2
      },
      "symbolSize": 4,
      "symbol": "emptyCircle",
      "smooth": false
    },
    "bar": {
      "itemStyle": {
        "barBorderWidth": 0,
        "barBorderColor": "rgba(224,218,218,0.86)"
      }
    },
    "pie": {
      "itemStyle": {
        "borderWidth": 0,
        "borderColor": "rgba(224,218,218,0.86)"
      }
    },
    "scatter": {
      "itemStyle": {
        "borderWidth": 0,
        "borderColor": "rgba(224,218,218,0.86)"
      }
    },
    "boxplot": {
      "itemStyle": {
        "borderWidth": 0,
        "borderColor": "rgba(224,218,218,0.86)"
      }
    },
    "parallel": {
      "itemStyle": {
        "borderWidth": 0,
        "borderColor": "rgba(224,218,218,0.86)"
      }
    },
    "sankey": {
      "itemStyle": {
        "borderWidth": 0,
        "borderColor": "rgba(224,218,218,0.86)"
      }
    },
    "funnel": {
      "itemStyle": {
        "borderWidth": 0,
        "borderColor": "rgba(224,218,218,0.86)"
      }
    },
    "gauge": {
      "itemStyle": {
        "borderWidth": 0,
        "borderColor": "rgba(224,218,218,0.86)"
      }
    },
    "candlestick": {
      "itemStyle": {
        "color": "#eb5454",
        "color0": "#47b262",
        "borderColor": "#eb5454",
        "borderColor0": "#47b262",
        "borderWidth": 1
      }
    },
    "graph": {
      "itemStyle": {
        "borderWidth": 0,
        "borderColor": "rgba(224,218,218,0.86)"
      },
      "lineStyle": {
        "width": 1,
        "color": "#f7fafc"
      },
      "symbolSize": 4,
      "symbol": "emptyCircle",
      "smooth": false,
      "color": [
        "#5470c6",
        "#91cc75",
        "#fac858",
        "#ee6666",
        "#73c0de",
        "#3ba272",
        "#fc8452",
        "#9a60b4",
        "#ea7ccc"
      ],
      "label": {
        "color": "#fefcbf"
      }
    },
    "map": {
      "itemStyle": {
        "areaColor": "#eee",
        "borderColor": "#444",
        "borderWidth": 0.5
      },
      "label": {
        "color": "#000"
      },
      "emphasis": {
        "itemStyle": {
          "areaColor": "rgba(255,215,0,0.8)",
          "borderColor": "#444",
          "borderWidth": 1
        },
        "label": {
          "color": "rgb(100,0,0)"
        }
      }
    },
    "geo": {
      "itemStyle": {
        "areaColor": "#eee",
        "borderColor": "#444",
        "borderWidth": 0.5
      },
      "label": {
        "color": "#000"
      },
      "emphasis": {
        "itemStyle": {
          "areaColor": "rgba(255,215,0,0.8)",
          "borderColor": "#444",
          "borderWidth": 1
        },
        "label": {
          "color": "rgb(100,0,0)"
        }
      }
    },
    "categoryAxis": {
      "axisLine": {
        "show": true,
        "lineStyle": {
          "color": "#f7fafc"
        }
      },
      "axisTick": {
        "show": true,
        "lineStyle": {
          "color": "#f7fafc"
        }
      },
      "axisLabel": {
        "show": true,
        "color": "#f7fafc"
      },
      "splitLine": {
        "show": false,
        "lineStyle": {
          "color": [
            "#E0E6F1"
          ]
        }
      },
      "splitArea": {
        "show": false,
        "areaStyle": {
          "color": [
            "rgba(250,250,250,0.2)",
            "rgba(210,219,238,0.2)"
          ]
        }
      }
    },
    "valueAxis": {
      "axisLine": {
        "show": true,
        "lineStyle": {
          "color": "#f7fafc"
        }
      },
      "axisTick": {
        "show": false,
        "lineStyle": {
          "color": "#6E7079"
        }
      },
      "axisLabel": {
        "show": true,
        "color": "#f7fafc"
      },
      "splitLine": {
        "show": true,
        "lineStyle": {
          "color": [
            "#f7fafc"
          ]
        }
      },
      "splitArea": {
        "show": false,
        "areaStyle": {
          "color": [
            "rgba(250,250,250,0.2)",
            "rgba(210,219,238,0.2)"
          ]
        }
      }
    },
    "logAxis": {
      "axisLine": {
        "show": false,
        "lineStyle": {
          "color": "#6E7079"
        }
      },
      "axisTick": {
        "show": false,
        "lineStyle": {
          "color": "#6E7079"
        }
      },
      "axisLabel": {
        "show": true,
        "color": "#f7fafc"
      },
      "splitLine": {
        "show": true,
        "lineStyle": {
          "color": [
            "#f7fafc"
          ]
        }
      },
      "splitArea": {
        "show": false,
        "areaStyle": {
          "color": [
            "rgba(250,250,250,0.2)",
            "rgba(210,219,238,0.2)"
          ]
        }
      }
    },
    "timeAxis": {
      "axisLine": {
        "show": true,
        "lineStyle": {
          "color": "#f7fafc"
        }
      },
      "axisTick": {
        "show": true,
        "lineStyle": {
          "color": "#f7fafc"
        }
      },
      "axisLabel": {
        "show": true,
        "color": "#f7fafc"
      },
      "splitLine": {
        "show": false,
        "lineStyle": {
          "color": [
            "#E0E6F1"
          ]
        }
      },
      "splitArea": {
        "show": false,
        "areaStyle": {
          "color": [
            "rgba(250,250,250,0.2)",
            "rgba(210,219,238,0.2)"
          ]
        }
      }
    },
    "toolbox": {
      "iconStyle": {
        "borderColor": "#f7fafc"
      },
      "emphasis": {
        "iconStyle": {
          "borderColor": "#f7fafc"
        }
      }
    },
    "legend": {
      "textStyle": {
        "color": "#f7fafc"
      }
    },
    "tooltip": {
      "axisPointer": {
        "lineStyle": {
          "color": "#f7fafc",
          "width": 1
        },
        "crossStyle": {
          "color": "#f7fafc",
          "width": 1
        }
      }
    },
    "timeline": {
      "lineStyle": {
        "color": "#DAE1F5",
        "width": 2
      },
      "itemStyle": {
        "color": "#A4B1D7",
        "borderWidth": 1
      },
      "controlStyle": {
        "color": "#A4B1D7",
        "borderColor": "#A4B1D7",
        "borderWidth": 1
      },
      "checkpointStyle": {
        "color": "#316bf3",
        "borderColor": "fff"
      },
      "label": {
        "color": "#A4B1D7"
      },
      "emphasis": {
        "itemStyle": {
          "color": "#FFF"
        },
        "controlStyle": {
          "color": "#A4B1D7",
          "borderColor": "#A4B1D7",
          "borderWidth": 1
        },
        "label": {
          "color": "#A4B1D7"
        }
      }
    },
    "visualMap": {
      "color": [
        "#bf9744",
        "#cfc0bd",
        "#f6efa6"
      ]
    },
    "dataZoom": {
      "handleSize": "undefined%",
      "textStyle": {}
    },
    "markPoint": {
      "label": {
        "color": "#fefcbf"
      },
      "emphasis": {
        "label": {
          "color": "#fefcbf"
        }
      }
    }
  });
}));
