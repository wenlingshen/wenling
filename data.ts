
import { CVData, ThesisData } from './types';

export const initialData: CVData = {
  name: "Wen-Ling Shen",
  title: "Forest Dynamic Laboratory Researcher",
  contact: {
    address: "Forest Dynamic Laboratory",
    department: "Department of Forestry and Natural resources",
    university: "National Chiayi University",
    fullAddress: "No.300 Syuefu Rd., Chiayi City 60004, Taiwan (R.O.C.)",
    phone: "+886-5-2717472",
    email: "wendy960811@gmail.com"
  },
  education: [
    {
      id: "edu-1",
      period: "2019-Present",
      degree: "Graduate Student",
      institution: "Department of Forestry and Natural Resources, National Chiayi University",
      location: "Chiayi, Taiwan"
    },
    {
      id: "edu-2",
      period: "2016-2019",
      degree: "Bachelor of Science (B.S.)",
      institution: "Department of Forestry and Natural Resources, National Chiayi University",
      location: "Chiayi, Taiwan"
    }
  ],
  researchProjects: [
    {
      id: "proj-1",
      citation: "Chao, W.-C. and Y.-C. Liu (2020-2021) Investigation of Plant Resources in Tashan major wildlife habitat and Pleione formosana nature reserve. 109CRC12_01 Chiayi Forest District Office, Forestry Bureau, Council of Agriculture, Executive Yuan, Taiwan."
    },
    {
      id: "proj-2",
      citation: "Chiang, T.-Y., C.-F. Hsieh, Y.-F. Hsu, W.-C. Chao and H.-Y. Lin (2019-2021) Adaptation, monitoring, and conservation of vulnerable ecosystems under the impacts of changing climate. Forestry Bureau, Council of Agriculture, Executive Yuan, Taiwan."
    },
    {
      id: "proj-3",
      citation: "Chao, W.-C., K.-J. Chao and G.-Z. Michael Song (2019) Re-census project of Nanjenshan Valley and Transect forest dynamic plot. tfbc-1080205 Forestry Bureau, Council of Agriculture, Executive Yuan, Taiwan."
    },
    {
      id: "proj-4",
      citation: "Chao, W.-C., K.-J. Chao and G.-Z. Michael Song (2018) Re-census project of Nanjenshan Lanjenchi forest dynamic plot. tfbc-1070204 Forestry Bureau, Council of Agriculture, Executive Yuan, Taiwan."
    },
    {
      id: "proj-5",
      citation: "Chao, W.-C., Y.-C. Liu and C.-L. Huang (2016) The genetic diversity analysis and population dynamic changes project of Pleione formosana in Pleione formosana nature reserve, Taiwan. Chiayi Forest District Office, Forestry Bureau, Council of Agriculture, Executive Yuan, Taiwan."
    },
    {
      id: "proj-6",
      citation: "Chao, W.-C. and Y. K. Liao (2016-2021) Maintenance, investigation, growth potential analysis and community revive project of Quercus aliena in Hsinchu region, Taiwan. Agriculture department, Hsinchu county government, Taiwan."
    }
  ],
  publications: [
    {
      id: "pub-1",
      type: "Poster",
      citation: "Shen, W.-L., W.-C. Chao, C.-L. Huang and Y.-C. Liu (2017) The population dynamic of Pleione formosana at Alishan area in Taiwan. Ecological Society of America 2017 Annual meeting."
    },
    {
      id: "pub-2",
      type: "Symposium",
      citation: "Shen, W.-L., Y.-C. Liu, C.-L. Huang and W.-C. Chao (2017) The effects of environmental factors on the growth of Pleione formosana at Alishan area. Congress of Forest Sustainability."
    },
    {
      id: "pub-3",
      type: "Symposium",
      citation: "Shen, W.-L., X.-W. Liu, Y.-W. Lee, C.-C. Ku and C.-Y. Liao (2020) Long-term spatial patterns of dead trees in the Lanjenchi tropical forest dynamic plot, Taiwan. Ecological Society of America 2020 Annual meeting."
    },
    {
      id: "pub-4",
      type: "Symposium",
      citation: "Shen, W.-L., Y.-W. Lee, C.-C. Ku and C.-Y. Liao (2020) Changes in spatial pattern of dead trees in the Lanjenchi tropical forest dynamic plot, Taiwan. Congress of Forest Sustainability."
    },
    {
      id: "pub-5",
      type: "Symposium",
      citation: "Shen, W.-L., Y.-W. Lee, C.-C. Ku and C.-Y. Liao (2021) The impact of density dependent on the spatial pattern of dead trees in the Lanjenchi tropical forest dynamic plot, Taiwan. Congress of Forest Sustainability."
    }
  ]
};

export const initialThesisData: ThesisData = {
  title: "探討欖仁溪樣區亞熱帶森林中死亡植株之分布格局",
  englishTitle: "Spatial patterns of dead trees in a subtropical forest at the Lanjenchi plot",
  student: "沈玟伶 (Wen-Ling Shen)",
  advisor: "趙偉村 (Wei-Chun Chao)",
  date: "June 2023",
  abstract: `植株發生死亡為森林動態發展的重要過程之一，然而造成植株死亡的因子十分多樣，其中以植株間的競爭已在許多森林中被證實是造成植株死亡的主因。透過空間點格局分析檢測存活與死亡植株的分布變化，可深入瞭解各個物種的資源運用與生存策略。欖仁溪動態樣區為國內少數保存完善的低海拔原始林，根據 1997 至 2019 年期間的 4 次每木調查資料，在 2013 年至 2019 年期間的死亡率最高。因此，本研究目的為瞭解欖仁溪樣區於該調查期間高死亡率下的空間資訊，並探討非生物與生物因子對死亡植株分布的影響。\n\n結果顯示，樣區內所有物種的死亡植株，不論是在所有植株的位置上或是考量地形條件的情況下，皆被證實為聚集死亡分布。此外，死亡植株檢測到負密度制約，主要發生在植株密度較高的區域。另一方面，大多數物種皆為隨機死亡分布，僅部分物種為聚集或規則死亡分布。`,
  introduction: `針對森林中植株的分布位置進行空間分析，有助於我們瞭解森林中的植群結構，以及各個物種的繁殖策略 (Condit et al., 2000; Birch et al., 2019)。長期資料檢測植群的分布格局變化，則有助於釐清植株如何運用資源，以及瞭解森林的發展過程。\n\n植株發生死亡為森林動態發展的重要過程之一。死亡的植株除了可被分解成為其他生物的養分以外，其釋出的空間也可作為其他植株的可利用資源(如：陽光、水與土壤養分等)，進而促使林木更新，影響森林的物種組成、地上部生物量以及立木結構發生改變。\n\n本研究聚焦於三個問題：\n1. 2013 年至 2019 年期間，樣區內整體死亡植株的分布是否為隨機死亡事件?\n2. 若非隨機死亡事件，樣區內整體死亡植株受到地形與密度制約的影響為何?\n3. 各個物種之死亡植株的空間資訊與整體植株之間是否有所差異?可能原因為何?`,
  materials: `研究地點\n欖仁溪森林動態樣區(東經 120°51′38″，北緯 22°03′23″)位於臺灣南端恆春半島的東側，隸屬於墾丁國家公園管理處的南仁山生態保護區內。樣區面積總達 5.88 ha。海拔高為 284 至 341 m，坡度為 0°~30°。\n\n野外調查與資料處理\n本研究僅採用 2013 年至 2019 年中存活與死亡植株的調查資料。所有胸高直徑(DBH) ≥ 1 cm 的木本植物皆為調查對象。\n\n空間點格局分析\n使用空間點格局分析來量化死亡植株在欖仁溪樣區中不同距離尺度下的空間分布。檢測方法包含：\n- 均質性普瓦松法 (Homogeneous Poisson analysis)\n- 異質性普瓦松法 (Heterogeneous Poisson analysis)\n- 成對相關函數 (Pair-correlation function, PCF)`,
  results: `結果顯示樣區內所有植株(包含死亡與存活植株)的死亡植株分布格局，在短距離尺度下呈現明顯的聚集分布。隨著距離尺度的增加，死亡植株的聚集程度有逐漸減弱。\n\n在密度制約檢測方面，結果顯示在各個距離尺度下，檢測值多大於 95% 隨機分布區間，表示死亡植株相較存活植株主要發生在鄰近植株密度較高的區域中，證實可能受到負密度制約的影響。`,
  discussion: `死亡植株分布的隨機程度：\n本研究檢測欖仁溪樣區內死亡植株的分布格局，結果顯示樣區內死亡植株呈現聚集的分布格局，尤其在短距離尺度的聚集程度最為明顯。這代表所有物種的死亡植株並非為隨機分布。\n\n地形因子的影響：\n考量地形條件下，所有物種的死亡植株僅在距離尺度小於 11m 時呈現聚集死亡分布。顯示樣區內死亡植株分布確實有受到環境異質性的影響。\n\n密度制約的影響：\n共有 80% 的物種之死亡植株分布有受到種內或種間密度制約的影響，以負密度制約為主，但也發現少數物種有受到正密度制約的影響。`,
  conclusion: `1. 欖仁溪樣區中所有物種的死亡植株分布並不符合隨機死亡事件。\n2. 考量地形條件下，死亡植株在短距離呈現聚集分布，可能主要發生在植株密度較高的區域。\n3. 大多数物種於族群內呈現隨機死亡分布。\n4. 陽性樹種呈現聚集死亡分布，主要受限於存活植株的分布位置。\n5. 大部分物種的死亡植株分布受到密度制約的影響，這可能有助於樣區內物種的共存。`,
  references: `Chao, W.-C., K.-J. Chao, G.-Z. M. Song and C.-F. Hsieh (2007a). Species composition and structure of the lowland subtropical rainforest at Lanjenchi, southern Taiwan. Taiwania 52:253-269.\n\nCondit, R., et al. (2000). Spatial patterns in the distribution of tropical tree species. Science 288:1414-1418.\n\nKu, C.-C., G.-Z. M. Song, K.-J. Chao and W.-C. Chao (2021). Species-habitat associations of tree species under the northeast monsoon wind-affected tropical forest at Lanjenchi Forest Dynamics Plot, Taiwan. Taiwania 66:39-47.\n\nShen, W.-L., et al. (2013). Forest dynamics of a subtropical monsoon forest in Dinghushan, China: recruitment, mortality and the space of community change. Journal of Tropical Ecology 29:131-145.\n\n趙偉村、宋國彰、趙國容 (2019). 南仁山欖仁溪森林動態樣區複查計畫. 行政院農業委員會林務局委託研究計劃.`,
  figures: [
    {
      id: "fig-1",
      title: "圖 5. 欖仁溪樣區的位置、氣候與地形圖",
      caption: "(A)欖仁溪 5.88 ha 樣區地形圖位於台灣的東南角; (B)檳榔測站的生態氣候圖; (C)欖仁溪 5.88 ha 樣區地形圖; (D)風花圖。",
      placeholderType: 'map'
    },
    {
      id: "fig-2",
      title: "圖 11. 欖仁溪樣區內所有物種的死亡植株之分布格局",
      caption: "(A)使用隨機標記假設模型; (B)使用異質性卜瓦松假設模型檢測在考量地形條件下。實線為檢測值；灰色區間為 95% 信賴區間。",
      placeholderType: 'chart'
    },
    {
      id: "fig-3",
      title: "圖 13. 5m 與 10m 距離尺度下，死亡植株於各個族群中分布格局之物種比例圖",
      caption: "內圈代表 5m，外圈代表 10m。灰色代表隨機死亡分布，橘色代表聚集死亡分布，藍色代表規則死亡分布。",
      placeholderType: 'plot'
    }
  ]
};
