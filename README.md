# First CT | Paediatric pneumonia

**Research demonstration · Synthetic inputs only · English and 中文**

First CT illustrates a 27-predictor XGBoost model for pulmonary consolidation on the first chest CT of children hospitalised with pneumonia. The study population consisted of children who underwent CT. The model estimates a finding on that scan. It does not predict later deterioration or establish whether imaging can be omitted.

Do not enter information about real patients. Do not use the demonstration for diagnosis, treatment or CT ordering.

## Try the example

Open the project website listed in the repository's About section if available. To work offline, download and extract the repository and open **index.html** in a current browser. No installation, account or server is needed to calculate predictions. The language toggle is at the top right.

The page starts with 27 synthetic inputs. Review the three tabs, change an input and select **Calculate**. Choose **Load example** to restore the example.

| Illustrative oxygen saturation | Probability displayed |
| --- | ---: |
| 97% | 24.7% |
| 98% (initial value) | 14.4% |
| 99% | 6.5% |

The simulation varies one reading while holding other inputs fixed. These figures are specific to the example. They are neither repeated measurements nor clinical thresholds. The explanation bars show contributions to the model's log odds. They do not identify causal effects.

## What this release contains

**index.html** contains the complete browser interface, fitted model parameters, preprocessing and JavaScript inference code. **verify.cjs** checks the synthetic example, the contributions and a missing-input scenario. With Node.js installed, run `node verify.cjs` from this folder. The check uses only built-in modules.

Investigators compared the calculation engine with stored model outputs for all 2,829 records locally. Absolute probability differences were below 0.000001. Classification agreed at 5%, 10%, 20% and 30%. These checks address software implementation only. This release contains no participant records, individual study predictions or training pipeline.

Calculations run in the browser. The application does not submit or store entries. A website host can log page visits. Use the downloaded HTML file to run the demo offline.

## 中文说明

本工具仅用于研究演示。请使用虚构示例，勿录入真实患儿资料。示例展示住院肺炎患儿首次胸部 CT 显示肺实变的估计概率，不能用于诊疗或决定是否进行 CT 检查。

右上角可切换为中文。下载并解压后，双击 index.html 即可离线运行。胎龄状态、大便性状和肺部啰音沿用原研究编码。不了解编码含义时，请保留示例值。
