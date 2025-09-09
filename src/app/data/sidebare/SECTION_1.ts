export const SECTION_1 = [
  {
    name: 'SECTION_1.MENU.TITLE.DASHBOARD',
    type: 'menuHeader'
  },
  {
    name: 'SECTION_1.MENU.LINK.DASHBOARD',
    link: 'dashboard',
    svgPath: "./assets/icons/extrat/home2.svg",
    size: 6,
    type: 'singleLink',
  },
  {
    name: 'SECTION_1.MENU.TITLE.CHART_GRAPH',
    svgPath: "./assets/icons/heroicons/outline/presentation-chart-line.svg",
    size: 6,
    type: 'dropdown',
    submenus: [
      {
        name: 'SECTION_1.MENU.LINK.ANALYTIC_GRAPH',
        link: 'chart_graph/analytic_graph'
      },
      {
        name: 'SECTION_1.MENU.LINK.BITTREX_CHART',
        link: 'chart_graph/bittrex'
      },
      {
        name: 'SECTION_1.MENU.LINK.DOUGHUNT_CHART',
        link: 'chart_graph/doughnut_chart'
      },
      {
        name: 'SECTION_1.MENU.LINK.GRANDIENT_STACKED',
        link: 'chart_graph/gradient_stacked'
      },
      {
        name: 'SECTION_1.MENU.LINK.LINE_CHART',
        link: 'chart_graph/line_chart'
      },
      {
        name: 'SECTION_1.MENU.LINK.LINE_RACE',
        link: 'chart_graph/line_race'
      },
      {
        name: 'SECTION_1.MENU.LINK.MAP_CHART',
        link: 'chart_graph/map_chart'
      },
      {
        name: 'SECTION_1.MENU.LINK.PIE_CHART',
        link: 'chart_graph/pie_chart'
      },
      {
        name: 'SECTION_1.MENU.LINK.PROPORTION_ROWSERS',
        link: 'chart_graph/proportion_rowers'
      },
      {
        name: 'SECTION_1.MENU.LINK.RAINFALL_EVAPORATION',
        link: 'chart_graph/rainfall_evaporation'
      },
      {
        name: 'SECTION_1.MENU.LINK.STACKED_COLUMN',
        link: 'chart_graph/stacked_column'
      },
    ]
  },
  {
    name: 'SECTION_1.MENU.TITLE.CALENDAR',
    svgPath: "./assets/icons/extrat/time7.svg",
    size: 6,
    type: 'dropdown',
    submenus: [
      {
        name: 'SECTION_1.MENU.LINK.ANGULAR_CALENDAR',
        link: 'calender/angular_calendar'
      },
      {
        name: 'SECTION_1.MENU.LINK.PRIMNG_CALENDAR',
        link: 'calender/primng_calendar'
      },
    ]
  },
  {
    name: 'SECTION_1.MENU.TITLE.COMPONENTS',
    svgPath: "./assets/icons/extrat/component.svg",
    size: 6,
    type: 'dropdown',
    submenus: [
      {
        name: 'SECTION_1.MENU.LINK.BUTTONS',
        link: 'form/buttons'
      },
      {
        name: 'SECTION_1.MENU.LINK.LAYOUT',
        link: 'form/layout'
      },
      {
        name: 'SECTION_1.MENU.LINK.INPUT',
        link: 'form/input'
      },
      {
        name: 'SECTION_1.MENU.LINK.INVALID_INPUT',
        link: 'form/invalid_input'
      }, {
        name: 'SECTION_1.MENU.LINK.PANELS',
        link: 'form/panels'
      },
      {
        name: 'SECTION_1.MENU.LINK.MENUS',
        link: 'form/menus'
      },
      {
        name: 'SECTION_1.MENU.LINK.FILES',
        link: 'form/files'
      },
      {
        name: 'SECTION_1.MENU.LINK.MISC',
        link: 'form/misc'
      },
    ]
  },
  {
    name: 'SECTION_1.MENU.TITLE.DATATABLE',
    svgPath: "./assets/icons/extrat/table3.svg",
    size: 6,
    type: 'dropdown',
    submenus: [
      {
        name: 'SECTION_1.MENU.LINK.LAZY',
        link: 'datatable/lazy'
      },
      {
        name: 'SECTION_1.MENU.LINK.BASIC',
        link: 'datatable/basic'
      },
      {
        name: 'SECTION_1.MENU.LINK.GRID_LINES',
        link: 'datatable/grid_lines'
      },
      {
        name: 'SECTION_1.MENU.LINK.COLUMN_GROUP',
        link: 'datatable/column_group'
      },
      {
        name: 'SECTION_1.MENU.LINK.ROW_EXPANSION',
        link: 'datatable/row_expansion'
      },
      {
        name: 'SECTION_1.MENU.LINK.EDIT',
        link: 'datatable/edit'
      },
      {
        name: 'SECTION_1.MENU.LINK.REORDER',
        link: 'datatable/reorder'
      },

      {
        name: 'SECTION_1.MENU.LINK.RESPONSIVE',
        link: 'datatable/responsive'
      },
      {
        name: 'SECTION_1.MENU.LINK.EXPORT',
        link: 'datatable/export'
      },
    ]
  },
  {
    name: 'SECTION_1.MENU.TITLE.ICONS',
    type: 'menuHeader'
  },
  {
    name: 'SECTION_1.MENU.LINK.ICONS',
    link: 'svg_icons/icons',
    svgPath: "./assets/icons/extrat/icons2.svg",
    size: 6,
    type: 'singleLink',
  }, {
    name: 'SECTION_1.MENU.TITLE.I18N',
    type: 'menuHeader'
  },
  {
    name: 'SECTION_1.MENU.TITLE.I18N',
    svgPath: "./assets/icons/extrat/earth.svg",
    size: 6,
    type: 'dropdown',
    submenus: [
      {
        name: 'SECTION_1.MENU.LINK.LANGUAGE',
        link: 'translation/language'
      },
      {
        name: 'SECTION_1.MENU.LINK.TRANSLATION',
        link: 'translation/translation'
      },
    ]
  },
  {
    name: 'SECTION_1.MENU.TITLE.LEARN',
    svgPath: "./assets/icons/extrat/learn.svg",
    size: 6,
    type: 'dropdown',
    submenus: [
      {
        name: 'SECTION_1.MENU.LINK.ANGULAR_INTRODUCTION',
        link: 'learn/angular_introduction'
      },
      {
        name: 'SECTION_1.MENU.LINK.GLOBAL_TIPS',
        link: 'learn/global_tips'
      },
    ]
  },
];
