# First CT | Lobar pneumonia on first chest CT

**Research demonstration · Synthetic inputs only · English and 中文**

First CT illustrates a 27-predictor XGBoost model for lobar pneumonia on the first chest CT of children hospitalised with pneumonia. The development field called “pulmonary consolidation” and the validation field called “lobar pneumonia” both referred to the study-specific diagnosis of lobar pneumonia on image review. Version 2.0 updates the wording and adds an external validation panel. The 27 inputs, fitted model and calculation engine are unchanged. The study population consisted of children who underwent CT. The model estimates a finding on that scan. It does not predict later deterioration or establish whether imaging can be omitted.

Do not enter information about real patients. Do not use the demonstration for diagnosis, treatment or CT ordering.

## Try the example

Open the [bilingual research demo](https://lime-y.github.io/firstct-pneumonia/) or download the project and open **index.html** in a current browser. No installation, account or server is needed to calculate predictions. The language toggle is at the top right.

The page starts with 27 synthetic inputs. Review the three tabs, change an input and select **Calculate**. Choose **Load example** to restore the example.

| Illustrative oxygen saturation | Probability displayed |
| --- | ---: |
| 97% | 24.7% |
| 98% (initial value) | 14.4% |
| 99% | 6.5% |

The simulation varies one reading while holding other inputs fixed. These figures are specific to the example. They are neither repeated measurements nor clinical thresholds. The explanation bars show contributions to the model's log odds. They do not identify causal effects.

## Read the external validation panel

The two buttons change the summary for the validation hospital. They do not change the synthetic example. Of 678 children, 145 had lobar pneumonia on first CT. All underwent CT.

| Illustrative threshold | Children below | Lobar pneumonia below | Sensitivity |
| --- | --- | --- | --- |
| 5% | 172/678 (25.4%) | 6/172 (3.5%) | 139/145 (95.9%) |
| 10% | 301/678 (44.4%) | 18/301 (6.0%) | 127/145 (87.6%) |

The groups overlap. The proportion below a threshold cannot estimate the proportion of avoidable scans. A score cannot establish whether a scan would change care or identify other disease. No threshold has been validated for withholding CT.

Among 396 children whose recorded oxygen saturation was 96–99%, we changed the input by one percentage point in each direction. At 5%, 129 crossed in either simulation, including 59 of 87 initially below 5%. At 10%, 163 crossed, including 83 of 171 initially below 10%. Each child counted once per threshold. These simulations do not measure repeatability in practice.

## What this release contains

**index.html** contains the complete browser interface, fitted model parameters, preprocessing and JavaScript inference code. **verify.cjs** checks the synthetic example, the contributions and a missing-input scenario. With Node.js installed, run `node verify.cjs` from this folder. The check uses only built-in modules.

Investigators compared the calculation engine with stored model outputs for all 2,829 records locally. Absolute probability differences were below 0.000001. Classification agreed at 5%, 10%, 20% and 30%. These checks address software implementation only. This release contains no participant records, individual study predictions or training pipeline.

Calculations run in the browser. The application does not submit or store entries. A website host can log page visits. Use the downloaded HTML file to run the demo offline.

## 中文说明

本工具仅用于研究演示。请使用虚构示例，勿录入真实患儿资料。示例展示住院肺炎患儿首次胸部 CT 提示大叶性肺炎的估计概率，不能用于诊疗或决定是否进行 CT 检查。

右上角可切换为中文。下载并解压后，双击 index.html 即可离线运行。胎龄状态、大便性状和肺部啰音沿用原研究编码。不了解编码含义时，请保留示例值。

在“外院验证”区切换 5% 或 10% 可查看固定的队列统计。两组有重叠，切换不会影响虚构示例。研究中所有患儿均接受了 CT，低于界值的比例不能解释为可避免检查的比例。模拟改变血氧读数用于展示模型敏感性，无法估算真实复测时的变化。
