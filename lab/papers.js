// Topics: 0 visual localization, 1 cross-modal localization, 2 embodied navigation.
// Mark confirmed acceptances with acceptanceOrder, newest first.
const papers = [
  {
    "year": 2026,
    "venue": "NeurIPS",
    "title": "OLA-Place: Cross-Modal Place Recognition without Global Descriptors",
    "authors": "Tianyi Shang, Zhenyu Li",
    "topic": 1,
    "url": "https://openreview.net/forum?id=xJJLGIE6Sb",
    "code": "https://github.com/nuozimiaowu/OLA-Place",
    "featured": true,
    "acceptanceOrder": 2
  },
  {
    "year": 2026,
    "venue": "NeurIPS",
    "title": "Hierarchical Graph Alignment for Cross-Modal 3D Scene Grounding",
    "authors": "Tianyi Shang, Zhenyu Li",
    "topic": 1,
    "url": "https://openreview.net/forum?id=FOlDXBOICc",
    "code": "https://github.com/nuozimiaowu/HiGraLoc",
    "featured": true,
    "acceptanceOrder": 3
  },
  {
    "year": 2026,
    "venue": "CVPR",
    "title": "A²GC: Asymmetric Aggregation with Geometric Constraints for Locally Aggregated Descriptors",
    "authors": "Zhenyu Li, Tianyi Shang",
    "topic": 0,
    "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Li_A2GC_Asymmetric_Aggregation_with_Geometric_Constraints_for_Locally_Aggregated_Descriptors_CVPR_2026_paper.pdf",
    "code": "https://github.com/CV4RA/A2GC",
    "figure": "CVPR.webp",
    "featured": true,
    "poster": "https://cvpr.thecvf.com/media/PosterPDFs/CVPR%202026/36393.png?t=1778054513.688499",
    "video": "https://www.youtube.com/watch?v=p0mnvVhDJFw",
    "acceptanceOrder": 5
  },
  {
    "year": 2026,
    "venue": "IEEE T-ITS",
    "title": "Language-Guided Hybrid Sequence Modeling for Vehicle Relocalization via Pose Estimation",
    "authors": "Zhenyu Li, Tianyi Shang, Pengjie Xu",
    "topic": 1,
    "url": "https://ieeexplore.ieee.org/document/11804511",
    "figure": "TITSL.webp",
    "acceptanceOrder": 1
  },
  {
    "year": 2026,
    "venue": "IEEE T-ASE",
    "title": "Hybrid State Space Modeling for Sequence-based Robot Localization Under Challenging Environments",
    "authors": "Zhenyu Li, Tianyi Shang",
    "topic": 0,
    "url": "https://ieeexplore.ieee.org/document/11614538",
    "figure": "TASE.webp",
    "acceptanceOrder": 4
  },
  {
    "year": 2026,
    "venue": "IEEE T-II",
    "title": "Seeing Through the Rain: Multistage Attention With Depth-Guided Restoration for Robust Localization",
    "authors": "Zhenyu Li, Tianyi Shang, Jinwei Qiao, Pengbo Liu, Zhaojun Deng",
    "topic": 0,
    "url": "https://ieeexplore.ieee.org/document/11457675",
    "code": "https://github.com/CV4RA/Diffu-VPR",
    "figure": "TIIrain.webp",
    "featured": true
  },
  {
    "year": 2026,
    "venue": "IEEE T-ITS",
    "title": "Vehicle-Scene Interaction: A Text-Driven 3-D Lidar Place Recognition Method for Autonomous Driving",
    "authors": "Tianyi Shang, Zhenyu Li, Pengjie Xu, Zhaojun Deng",
    "topic": 1,
    "url": "https://ieeexplore.ieee.org/document/11456443",
    "figure": "TITSVS.webp"
  },
  {
    "year": 2026,
    "venue": "ESWA",
    "title": "Quadruplet-attention transformer for scale-invariant robot place recognition",
    "authors": "Zhenyu Li, Pengjie Xu",
    "topic": 0,
    "url": "https://www.sciencedirect.com/science/article/pii/S0957417425043714",
    "code": "https://github.com/CV4RA/AQPT-VPR",
    "figure": "ESWA.webp"
  },
  {
    "year": 2026,
    "venue": "arXiv",
    "title": "Decoupling Question Selection from Coordinate Decoding in Language-Based 3D Localization",
    "authors": "Shuhan Dong, Ruotong Xu, Zhenyu Li",
    "topic": 1,
    "url": "https://arxiv.org/abs/2612.21687"
  },
  {
    "year": 2026,
    "venue": "arXiv",
    "title": "OccReason-KITTI: A Benchmark for 3D Occlusion Reasoning",
    "authors": "Zhenyu Li",
    "topic": 2,
    "url": "https://arxiv.org/abs/2612.05038",
    "code": "https://github.com/CV4RA/OccReason-KITTI"
  },
  {
    "year": 2026,
    "venue": "arXiv",
    "title": "Epistemically Gated Chrono-Topological Visual Memory for Physical-World Multimodal Reasoning",
    "authors": "Zhenyu Li, Shuhan Dong, Ruotong Xu, Jinwei Qiao",
    "topic": 2,
    "url": "https://arxiv.org/abs/2612.01396",
    "code": "https://github.com/CV4RA/ChronoVPR-VQA"
  },
  {
    "year": 2026,
    "venue": "arXiv",
    "title": "SCAR: Spatial Consistency-Aware Reranking of Localization Hypotheses for Text-to-Point-Cloud Localization",
    "authors": "Shuhan Dong, Ruotong Xu, Zhenyu Li, Jinwei Qiao",
    "topic": 1,
    "url": "https://arxiv.org/abs/2611.18240"
  },
  {
    "year": 2026,
    "venue": "arXiv",
    "title": "AcrossPlace: Do Vision–Language Models Recognize Places Beyond Their Source Views? A Comprehensive Benchmark",
    "authors": "Zhenyu Li, Shuhan Dong, Ruotong Xu, Qingyu Zhu",
    "topic": 2,
    "url": "https://arxiv.org/abs/2611.15314",
    "code": "https://github.com/CV4RA/AcrossPlace",
    "featured": true
  },
  {
    "year": 2025,
    "venue": "IEEE RA-L",
    "title": "FourierPlace: A Vision-Language Localization Framework Based on Frequency Domain Representations",
    "authors": "Tianyi Shang, Zhenyu Li, Shuaishuai Lu, Pengjie Xu",
    "topic": 1,
    "url": "https://ieeexplore.ieee.org/document/11260932",
    "code": "https://github.com/nuozimiaowu/FourierPlace",
    "figure": "RAL.webp"
  },
  {
    "year": 2025,
    "venue": "IROS",
    "title": "MambaPlace: Text-to-Point-Cloud Cross-Modal Place Recognition with Attention Mamba Mechanisms",
    "authors": "Tianyi Shang, Zhenyu Li, Pengjie Xu, Jinwei Qiao",
    "topic": 1,
    "url": "https://ieeexplore.ieee.org/document/11246747",
    "code": "https://github.com/CV4RA/MambaPlace",
    "figure": "mamba.webp"
  },
  {
    "year": 2025,
    "venue": "IROS",
    "title": "Bridging Text and Vision: A Multi-View Text-Vision Registration Approach for Cross-Modal Place Recognition",
    "authors": "Tianyi Shang, Zhenyu Li, Pengjie Xu, Jinwei Qiao, Gang Chen, Zihan Ruan, Weijun Hu",
    "topic": 1,
    "url": "https://ieeexplore.ieee.org/document/11246871",
    "code": "https://github.com/nuozimiaowu/Text4VPR",
    "figure": "Text4VPR.webp"
  },
  {
    "year": 2025,
    "venue": "Artificial Intelligence Review",
    "title": "Place recognition meet multiple modalities: a comprehensive review, current challenges and future development",
    "authors": "Zhenyu Li, Tianyi Shang, Pengjie Xu, Zhaojun Deng",
    "topic": 1,
    "url": "https://link.springer.com/article/10.1007/s10462-025-11367-8",
    "code": "https://github.com/CV4RA/SOTA-Place-Recognitioner",
    "figure": "acm.webp",
    "pdf": "https://arxiv.org/abs/2505.14068"
  },
  {
    "year": 2025,
    "venue": "IEEE T-ITS",
    "title": "Multi-Modal Attention Perception for Intelligent Vehicle Navigation using Deep Reinforcement Learning",
    "authors": "Zhenyu Li, Tianyi Shang, Pengjie Xu",
    "topic": 2,
    "url": "https://ieeexplore.ieee.org/document/10877697",
    "code": "https://github.com/CV4RA/MMAP-DRL-Nav",
    "figure": "its.webp",
    "featured": true
  },
  {
    "year": 2025,
    "venue": "IEEE T-AI",
    "title": "CWPFormer: Towards High-performance Visual Place Recognition for Robot with Cross-weight Attention Learning",
    "authors": "Zhenyu Li, Pengjie Xu, Tianyi Shang",
    "topic": 0,
    "url": "https://ieeexplore.ieee.org/document/10872972",
    "code": "https://github.com/CV4RA/CWPFormer",
    "figure": "tai.webp"
  },
  {
    "year": 2024,
    "venue": "IEEE T-ITS",
    "title": "Feature-Level Knowledge Distillation for Place Recognition Based on Soft-Hard Labels Teaching Paradigm",
    "authors": "Zhenyu Li, Pengjie Xu, Zhenbiao Dong, Ruirui Zhang, Zhaojun Deng",
    "topic": 0,
    "url": "https://ieeexplore.ieee.org/document/10759546",
    "code": "https://github.com/CV4RA/ASHT-KD",
    "figure": "feature.webp"
  },
  {
    "year": 2024,
    "venue": "IEEE T-II",
    "title": "Toward robust visual place recognition for mobile robots with an end-to-end dark-enhanced net",
    "authors": "Zhenyu Li, Tianyi Shang, Pengjie Xu, Zhaojun Deng, Ruirui Zhang",
    "topic": 0,
    "url": "https://ieeexplore.ieee.org/document/10726589",
    "code": "https://github.com/CV4RA/Dark-enhanced-VPR-Net",
    "figure": "toward.webp"
  }
];
