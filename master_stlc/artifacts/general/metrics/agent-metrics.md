# STLC Token Usage

Source: `C:\Users\DipakMandlik\.claude\projects\C--Users-DipakMandlik-Desktop-AgenticAI-Final-implementation-AgenticAI-master-stlc`

## Per Phase

| Phase | Input | Output | Cache Write | Cache Read | Total | Hit Rate | Cache ROI | Msgs | Runs |
|---|---|---|---|---|---|---|---|---|---|
| orchestrator | 1.9K | 729.5K | 6.5M | 90.3M | 97.6M | 93.3% | 13.8x | 1295 | 41 |
| automation-generation | 407 | 544.7K | 1.4M | 7.8M | 9.8M | 85.0% | 5.7x | 187 | 15 |
| execution | 517 | 188.6K | 575.6K | 6.5M | 7.2M | 91.8% | 11.3x | 251 | 16 |
| repository-discovery | 1.2K | 80.0K | 760.1K | 3.4M | 4.2M | 81.7% | 4.5x | 197 | 8 |
| automation-review | 115 | 132.1K | 550.1K | 3.3M | 3.9M | 85.6% | 5.9x | 102 | 7 |
| other | 380 | 56.6K | 662.7K | 2.6M | 3.3M | 79.9% | 4.0x | 98 | 7 |
| test-review | 95 | 166.4K | 618.2K | 1.9M | 2.7M | 75.7% | 3.1x | 78 | 9 |
| manual-test-generation | 78 | 227.1K | 584.7K | 1.8M | 2.6M | 75.0% | 3.0x | 63 | 7 |
| self-healing | 90 | 35.4K | 177.6K | 2.3M | 2.5M | 92.8% | 13.0x | 45 | 3 |
| reporting | 261 | 67.8K | 833.9K | 1.3M | 2.2M | 61.5% | 1.6x | 45 | 6 |
| requirement-analysis | 90 | 61.3K | 340.7K | 660.4K | 1.1M | 66.0% | 1.9x | 67 | 11 |
| test-plan | 38 | 98.3K | 174.9K | 191.4K | 464.7K | 52.2% | 1.1x | 26 | 7 |
| impact-analysis | 119 | 46.1K | 274.3K | 121.1K | 441.7K | 30.6% | 0.4x | 24 | 7 |
| **TOTAL** | **5.3K** | **2.4M** | **13.5M** | **122.2M** | **138.1M** | **90.1%** | **9.1x** | **2478** | **144** |

## Per Agent

| Agent | Input | Output | Cache Write | Cache Read | Total | Hit Rate | Cache ROI | Msgs | Runs |
|---|---|---|---|---|---|---|---|---|---|
| main-session (orchestrator) | 1.4K | 515.6K | 5.3M | 79.1M | 84.9M | 93.8% | 15.0x | 893 | 20 |
| stlc-orchestrator | 555 | 213.9K | 1.3M | 11.2M | 12.7M | 89.8% | 8.8x | 402 | 21 |
| automation-generation-agent | 171 | 516.4K | 916.7K | 7.4M | 8.8M | 89.0% | 8.1x | 146 | 7 |
| execution-agent | 416 | 132.1K | 370.1K | 5.7M | 6.2M | 93.9% | 15.4x | 208 | 9 |
| repository-discovery-agent | 1.2K | 80.0K | 760.1K | 3.4M | 4.2M | 81.7% | 4.5x | 197 | 8 |
| automation-review-agent | 115 | 132.1K | 550.1K | 3.3M | 3.9M | 85.6% | 5.9x | 102 | 7 |
| test-review-agent | 95 | 166.4K | 618.2K | 1.9M | 2.7M | 75.7% | 3.1x | 78 | 9 |
| manual-test-generation-agent | 78 | 227.1K | 584.7K | 1.8M | 2.6M | 75.0% | 3.0x | 63 | 7 |
| self-healing-agent | 90 | 35.4K | 177.6K | 2.3M | 2.5M | 92.8% | 13.0x | 45 | 3 |
| reporting-agent | 261 | 67.8K | 833.9K | 1.3M | 2.2M | 61.5% | 1.6x | 45 | 6 |
| pr-generation-agent | 331 | 35.8K | 533.0K | 1.1M | 1.7M | 68.1% | 2.1x | 58 | 5 |
| requirement-analysis-agent | 90 | 61.3K | 340.7K | 660.4K | 1.1M | 66.0% | 1.9x | 67 | 11 |
| general-purpose | 33 | 17.0K | 85.4K | 907.9K | 1.0M | 91.4% | 10.6x | 27 | 1 |
| failure-analysis-agent | 76 | 52.0K | 177.9K | 756.6K | 986.6K | 81.0% | 4.3x | 38 | 6 |
| framework-selection-agent | 236 | 28.4K | 464.5K | 453.6K | 946.7K | 49.4% | 1.0x | 41 | 8 |
| fork | 16 | 3.7K | 44.3K | 579.0K | 627.0K | 92.9% | 13.1x | 13 | 1 |
| test-planning-agent | 38 | 98.3K | 174.9K | 191.4K | 464.7K | 52.2% | 1.1x | 26 | 7 |
| impact-analysis-agent | 119 | 46.1K | 274.3K | 121.1K | 441.7K | 30.6% | 0.4x | 24 | 7 |
| defect-analysis-agent | 25 | 4.5K | 27.5K | 28.6K | 60.7K | 50.9% | 1.0x | 5 | 1 |
| **TOTAL** | **5.3K** | **2.4M** | **13.5M** | **122.2M** | **138.1M** | **90.1%** | **9.1x** | **2478** | **144** |
