# STLC Token Usage

Source: `C:\Users\DipakMandlik\.claude\projects\C--Users-DipakMandlik-Desktop-AgenticAI-Final-implementation-AgenticAI-master-stlc`

## Per Phase

| Phase | Input | Output | Cache Write | Cache Read | Total | Hit Rate | Cache ROI | Msgs | Runs |
|---|---|---|---|---|---|---|---|---|---|
| orchestrator | 1.9K | 683.7K | 6.2M | 84.2M | 91.1M | 93.1% | 13.5x | 1248 | 39 |
| automation-generation | 459 | 602.6K | 1.6M | 8.6M | 10.8M | 84.2% | 5.3x | 211 | 17 |
| execution | 517 | 188.6K | 575.6K | 6.5M | 7.2M | 91.8% | 11.3x | 251 | 16 |
| repository-discovery | 1.2K | 88.7K | 809.4K | 3.5M | 4.4M | 81.2% | 4.3x | 205 | 9 |
| test-review | 137 | 208.9K | 789.2K | 3.1M | 4.1M | 79.9% | 4.0x | 116 | 11 |
| automation-review | 125 | 165.6K | 608.6K | 3.3M | 4.1M | 84.5% | 5.5x | 108 | 8 |
| other | 380 | 56.6K | 662.7K | 2.6M | 3.3M | 79.9% | 4.0x | 98 | 7 |
| manual-test-generation | 91 | 253.1K | 668.6K | 2.2M | 3.1M | 76.3% | 3.2x | 74 | 8 |
| self-healing | 90 | 35.4K | 177.6K | 2.3M | 2.5M | 92.8% | 13.0x | 45 | 3 |
| reporting | 261 | 67.8K | 833.9K | 1.3M | 2.2M | 61.5% | 1.6x | 45 | 6 |
| requirement-analysis | 95 | 65.9K | 355.0K | 683.9K | 1.1M | 65.8% | 1.9x | 70 | 12 |
| impact-analysis | 141 | 55.0K | 336.0K | 150.0K | 541.0K | 30.9% | 0.4x | 28 | 8 |
| test-plan | 43 | 113.2K | 205.7K | 217.8K | 536.7K | 51.4% | 1.1x | 29 | 8 |
| **TOTAL** | **5.4K** | **2.6M** | **13.8M** | **118.6M** | **135.1M** | **89.5%** | **8.6x** | **2528** | **152** |

## Per Agent

| Agent | Input | Output | Cache Write | Cache Read | Total | Hit Rate | Cache ROI | Msgs | Runs |
|---|---|---|---|---|---|---|---|---|---|
| main-session (orchestrator) | 1.2K | 441.8K | 4.7M | 71.0M | 76.2M | 93.7% | 15.0x | 793 | 18 |
| stlc-orchestrator | 630 | 241.9K | 1.5M | 13.2M | 14.9M | 89.9% | 8.9x | 455 | 21 |
| automation-generation-agent | 194 | 571.8K | 1.0M | 8.1M | 9.7M | 88.6% | 7.8x | 165 | 8 |
| execution-agent | 416 | 132.1K | 370.1K | 5.7M | 6.2M | 93.9% | 15.4x | 208 | 9 |
| repository-discovery-agent | 1.2K | 88.7K | 809.4K | 3.5M | 4.4M | 81.2% | 4.3x | 205 | 9 |
| test-review-agent | 137 | 208.9K | 789.2K | 3.1M | 4.1M | 79.9% | 4.0x | 116 | 11 |
| automation-review-agent | 125 | 165.6K | 608.6K | 3.3M | 4.1M | 84.5% | 5.5x | 108 | 8 |
| manual-test-generation-agent | 91 | 253.1K | 668.6K | 2.2M | 3.1M | 76.3% | 3.2x | 74 | 8 |
| self-healing-agent | 90 | 35.4K | 177.6K | 2.3M | 2.5M | 92.8% | 13.0x | 45 | 3 |
| reporting-agent | 261 | 67.8K | 833.9K | 1.3M | 2.2M | 61.5% | 1.6x | 45 | 6 |
| pr-generation-agent | 331 | 35.8K | 533.0K | 1.1M | 1.7M | 68.1% | 2.1x | 58 | 5 |
| requirement-analysis-agent | 95 | 65.9K | 355.0K | 683.9K | 1.1M | 65.8% | 1.9x | 70 | 12 |
| framework-selection-agent | 265 | 30.8K | 565.0K | 495.6K | 1.1M | 46.7% | 0.9x | 46 | 9 |
| general-purpose | 33 | 17.0K | 85.4K | 907.9K | 1.0M | 91.4% | 10.6x | 27 | 1 |
| failure-analysis-agent | 76 | 52.0K | 177.9K | 756.6K | 986.6K | 81.0% | 4.3x | 38 | 6 |
| fork | 16 | 3.7K | 44.3K | 579.0K | 627.0K | 92.9% | 13.1x | 13 | 1 |
| impact-analysis-agent | 141 | 55.0K | 336.0K | 150.0K | 541.0K | 30.9% | 0.4x | 28 | 8 |
| test-planning-agent | 43 | 113.2K | 205.7K | 217.8K | 536.7K | 51.4% | 1.1x | 29 | 8 |
| defect-analysis-agent | 25 | 4.5K | 27.5K | 28.6K | 60.7K | 50.9% | 1.0x | 5 | 1 |
| **TOTAL** | **5.4K** | **2.6M** | **13.8M** | **118.6M** | **135.1M** | **89.5%** | **8.6x** | **2528** | **152** |
