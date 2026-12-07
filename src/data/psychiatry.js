/* ------------------------------------------------------------------ *
 *  PSYCHIATRY — clerkship objectives
 *
 *  Shape (see src/data/_template.js to start a new rotation):
 *
 *    { id, name, short, sections: [
 *        { num, title, blurb, groups: [ { title, items: [...] } ] }
 *    ]}
 *
 *  A leading "★" on an item marks it high-yield.
 *  This file is pure data — no imports, no logic.
 *
 *  Content follows the NBME Psychiatry Subject Examination content
 *  outline (Behavioral health 65-70%, Nervous system and special
 *  senses 10-15%, General principles 5-10%, Other systems 5-10%,
 *  Social sciences 1-5%; Diagnosis including foundational science
 *  65-70%, Pharmacotherapy, intervention and management 30-35%;
 *  Ambulatory 60-65%, Emergency department 20-30%, Inpatient 5-10%;
 *  age 13 and older 85-90%) and the published psychiatry clerkship
 *  objectives of East Tennessee State University, the University of
 *  North Dakota, Drexel University, George Washington University,
 *  and Des Moines University, with diagnostic criteria from
 *  DSM-5-TR.
 * ------------------------------------------------------------------ */

const psychiatry = {
  id: "psychiatry",
  name: "Psychiatry",
  short: "PSYCH",
  sections: [
    {
      num: "01",
      title: "Clinical skills",
      blurb: "The psychiatric interview and history, the mental status examination, biopsychosocial formulation, risk assessment, and documentation.",
      groups: [
        {
          title: "Psychiatric interview and history",
          items: [
            "★ Obtain a complete psychiatric history, including chief complaint, history of present illness with onset and course, past psychiatric history, medical history, medications, substance use, family history, developmental and social history, and review of systems, and organize it into a problem list",
            "Conduct a psychiatric interview that establishes rapport and a therapeutic alliance, using open-ended and focused questions and adapting language to the patient's developmental level, culture, and cognitive capacity",
            "Elicit collateral information from family, caregivers, and prior records when the patient's history is incomplete or unreliable, and state how collateral changes the assessment",
            "Assess the patient's premorbid functioning, personality, coping style, and supports, and describe how these shape prognosis and the treatment plan",
            "Distinguish a screening interview from a comprehensive diagnostic interview and state when each is appropriate",
            "Obtain a substance use history including age of onset, quantity and frequency, route, withdrawal symptoms, prior treatment attempts, and consequences",
          ],
        },
        {
          title: "Mental status examination",
          items: [
            "★ Perform and document a complete mental status examination, including appearance, behavior, speech, mood, affect, thought process, thought content, perception, cognition, insight, and judgment",
            "Distinguish mood from affect and describe affect by range, reactivity, stability, and appropriateness",
            "Distinguish thought process abnormalities (circumstantiality, tangentiality, flight of ideas, loose associations, perseveration, thought blocking) and state the disorders in which each appears",
            "Distinguish thought content abnormalities, including delusions by type (persecutory, grandiose, referential, somatic, nihilistic), obsessions, and suicidal and homicidal ideation",
            "Distinguish hallucinations by sensory modality and state the diagnostic significance of auditory hallucinations in psychosis, visual hallucinations in delirium, and hypnagogic hallucinations in narcolepsy",
            "Assess cognition at the bedside, including orientation, attention, memory, language, visuospatial function, and executive function, and distinguish a screening examination from formal neuropsychological testing",
            "Apply and interpret brief cognitive screening instruments (Mini-Mental State Examination, Montreal Cognitive Assessment) and state their limitations in detecting mild impairment",
            "Assess insight and judgment and state how impaired insight changes the management plan",
          ],
        },
        {
          title: "Formulation, risk assessment and documentation",
          items: [
            "★ Formulate a case using the biopsychosocial model, integrating predisposing, precipitating, perpetuating, and protective factors into a coherent explanation of the presentation",
            "Construct a differential diagnosis for a psychiatric presentation, including primary psychiatric disorders, substance-induced disorders, and general medical conditions that mimic psychiatric illness",
            "★ Assess suicide risk, including ideation, plan, intent, access to means, prior attempts, protective factors, and warning signs, and stratify risk to guide the level of care",
            "Assess risk of violence and homicide, including ideation, plan, intent, access to weapons, history of violence, and command hallucinations, and state the interventions for each level of risk",
            "Assess decision-making capacity, including understanding, appreciation, reasoning, and expression of a choice, and distinguish capacity from competence",
            "Present a psychiatric patient concisely, including the history, mental status examination, formulation, differential diagnosis, and plan, in oral and written form",
            "Write a psychiatric admission note, progress note, and discharge plan, including risk assessment, level of care, and safety planning",
            "Counsel a patient and family on a new psychiatric diagnosis, addressing stigma, prognosis, and treatment options, and confirm understanding using teach-back",
          ],
        },
      ],
    },
    {
      num: "02",
      title: "Mood disorders",
      blurb: "Depressive and bipolar disorders: diagnosis by DSM-5-TR criteria, rating scales, pharmacotherapy, psychotherapy, and electroconvulsive therapy.",
      groups: [
        {
          title: "Depressive disorders",
          items: [
            "★ Diagnose major depressive disorder using DSM-5-TR criteria, including the required number and duration of symptoms, and distinguish it from normal bereavement and adjustment disorder",
            "Distinguish major depressive disorder with melancholic, atypical, psychotic, catatonic, and seasonal features by presentation and treatment implications",
            "Diagnose persistent depressive disorder and distinguish it from major depressive disorder and from personality traits",
            "Recognize postpartum depression and postpartum psychosis, state their time course, and identify which requires emergency intervention",
            "Apply and interpret depression rating scales (Patient Health Questionnaire-9, Hamilton Depression Rating Scale) and state how scores guide treatment decisions",
            "Evaluate a patient with depression for suicidality, psychosis, substance use, and medical mimics including hypothyroidism, anemia, and medication effects",
            "★ Manage major depressive disorder, selecting first-line pharmacotherapy, psychotherapy, or both by severity, and state the criteria for switching, augmenting, and referring for electroconvulsive therapy",
            "State the indications, contraindications, and adverse effects of electroconvulsive therapy and distinguish it from transcranial magnetic stimulation",
            "Recognize treatment-resistant depression and state the augmentation strategies and referral indications",
          ],
        },
        {
          title: "Bipolar and related disorders",
          items: [
            "★ Diagnose bipolar I disorder, bipolar II disorder, and cyclothymic disorder using DSM-5-TR criteria, distinguishing manic, hypomanic, and major depressive episodes by duration and severity",
            "Distinguish a manic episode from a hypomanic episode and from substance-induced mood symptoms and hyperthyroidism",
            "Recognize mixed features in a mood episode and state how they change prognosis and treatment",
            "★ Manage acute mania, including the roles of lithium, valproate, and atypical antipsychotics, and state the indications for hospitalization and for involuntary treatment",
            "Manage bipolar depression, distinguishing treatments that are effective from those that risk switching the patient into mania",
            "Counsel a patient with bipolar disorder on maintenance therapy, adherence, and early warning signs of relapse",
            "State the principles of mood stabilizer monitoring, including lithium levels, renal and thyroid function, and valproate levels and teratogenicity",
            "Distinguish bipolar disorder from borderline personality disorder, attention-deficit/hyperactivity disorder, and schizophrenia by course, mood pattern, and psychotic features",
          ],
        },
      ],
    },
    {
      num: "03",
      title: "Psychotic disorders",
      blurb: "Schizophrenia and the schizophrenia spectrum: diagnosis by duration and mood relationship, first-episode workup, antipsychotic therapy, and adverse effects.",
      groups: [
        {
          title: "Schizophrenia spectrum",
          items: [
            "★ Diagnose schizophrenia using DSM-5-TR criteria, including the required duration, and distinguish positive symptoms (hallucinations, delusions, disorganized speech and behavior) from negative symptoms (flat affect, alogia, avolition, anhedonia, asociality)",
            "Distinguish schizophrenia from schizophreniform disorder, brief psychotic disorder, schizoaffective disorder, and delusional disorder by duration and the relationship between psychosis and mood episodes",
            "Describe the phases of schizophrenia (prodromal, active, residual) and state the prognostic factors",
            "Evaluate a first episode of psychosis, including the medical workup to exclude substance-induced psychosis, thyroid disease, and neurologic causes",
            "Recognize catatonia, including its motor, behavioral, and vital sign features, and state the first-line treatment and the risks of untreated catatonia",
            "★ Manage schizophrenia with antipsychotic therapy, distinguishing first-generation from second-generation agents by efficacy, extrapyramidal effects, and metabolic effects",
            "Recognize and manage extrapyramidal side effects of antipsychotics, including acute dystonia, akathisia, parkinsonism, and tardive dyskinesia, and state the treatment of each",
            "Recognize neuroleptic malignant syndrome by its features (fever, rigidity, autonomic instability, elevated creatine kinase) and state the immediate management",
            "State the indications for clozapine, its monitoring requirements for agranulocytosis, and its adverse effects including seizures, myocarditis, and metabolic syndrome",
            "Counsel a patient on antipsychotic adherence, including long-acting injectable formulations, and state the strategies for treatment nonadherence",
            "Distinguish delusional disorder from schizophrenia and from mood disorders with psychotic features",
            "Recognize shared psychotic disorder and brief psychotic disorder and state their course and management",
          ],
        },
      ],
    },
    {
      num: "04",
      title: "Anxiety, obsessive-compulsive and trauma-related disorders",
      blurb: "Anxiety disorders, obsessive-compulsive and related disorders, and trauma- and stressor-related disorders: criteria, medical mimics, and first-line treatments.",
      groups: [
        {
          title: "Anxiety disorders",
          items: [
            "★ Diagnose generalized anxiety disorder, panic disorder, social anxiety disorder, and specific phobia using DSM-5-TR criteria, and distinguish each by its core fear and avoidance pattern",
            "Distinguish panic attacks from panic disorder and from medical mimics including hyperthyroidism, pheochromocytoma, and cardiac arrhythmia",
            "Evaluate anxiety in a patient, distinguishing primary anxiety disorders from anxiety secondary to medical illness, substances, and medications",
            "★ Manage anxiety disorders with first-line pharmacotherapy and cognitive behavioral therapy, and state the role and risks of benzodiazepines",
            "Recognize the presentation and management of agoraphobia and its overlap with panic disorder",
          ],
        },
        {
          title: "Obsessive-compulsive and trauma-related disorders",
          items: [
            "★ Diagnose obsessive-compulsive disorder using DSM-5-TR criteria, distinguishing obsessions from compulsions, and distinguish it from obsessive-compulsive personality disorder",
            "Manage obsessive-compulsive disorder with selective serotonin reuptake inhibitors and exposure and response prevention, and state when augmentation is indicated",
            "Recognize body dysmorphic disorder, hoarding disorder, and trichotillomania, and distinguish each from obsessive-compulsive disorder",
            "★ Diagnose posttraumatic stress disorder using DSM-5-TR criteria, including the four symptom clusters, and distinguish it from acute stress disorder and adjustment disorder",
            "Manage posttraumatic stress disorder with trauma-focused psychotherapy and pharmacotherapy, and state the role of prazosin for nightmares",
            "Recognize acute stress disorder and adjustment disorder and state their time course and management",
            "Evaluate a patient with trauma exposure for dissociation, substance use, and suicidality",
          ],
        },
      ],
    },
    {
      num: "05",
      title: "Substance use disorders",
      blurb: "Alcohol and other substance use disorders: intoxication and withdrawal syndromes, screening, motivational interviewing, and medication-assisted treatment.",
      groups: [
        {
          title: "Alcohol use disorder",
          items: [
            "★ Diagnose alcohol use disorder using DSM-5-TR criteria and grade its severity",
            "Recognize alcohol intoxication, including its features and the indications for medical evaluation",
            "★ Recognize alcohol withdrawal, including its timeline, and manage it with benzodiazepines using a symptom-triggered protocol, stating the indications for intensive care",
            "Recognize delirium tremens and alcohol withdrawal seizures and state their management",
            "Recognize Wernicke encephalopathy and Korsakoff syndrome, state their association with thiamine deficiency, and state the treatment",
            "Manage alcohol use disorder with pharmacotherapy, including naltrexone, acamprosate, and disulfiram, and state their mechanisms and contraindications",
            "Counsel a patient on alcohol use using motivational interviewing and state the principles of brief intervention and referral",
          ],
        },
        {
          title: "Other substances",
          items: [
            "★ Distinguish the intoxication and withdrawal syndromes of opioids, stimulants, cannabis, benzodiazepines, and nicotine by presentation, vital signs, and time course",
            "Recognize opioid withdrawal and manage it, distinguishing symptomatic treatment from medication-assisted treatment with buprenorphine and methadone",
            "Recognize opioid intoxication and overdose and state the role of naloxone, including its duration of action relative to opioids",
            "Recognize stimulant intoxication and withdrawal, including cocaine and methamphetamine, and state the management of agitation, hyperthermia, and cardiac complications",
            "Recognize benzodiazepine withdrawal and state why it requires a gradual taper and medical supervision",
            "Recognize cannabis intoxication and cannabis use disorder, including cannabis hyperemesis syndrome",
            "Screen for substance use with validated instruments (AUDIT-C, CAGE, DAST) and state how results guide referral",
            "Evaluate a patient with substance use for co-occurring psychiatric disorders and state the principles of dual diagnosis treatment",
            "State the principles of harm reduction and the role of peer support and 12-step programs in recovery",
          ],
        },
      ],
    },
    {
      num: "06",
      title: "Personality, eating, somatic, sleep and impulse control disorders",
      blurb: "Personality disorders by cluster, eating disorders and refeeding, somatic symptom and related disorders, sleep-wake disorders, and impulse control disorders.",
      groups: [
        {
          title: "Personality disorders",
          items: [
            "★ Distinguish the personality disorder clusters (A: odd/eccentric; B: dramatic/emotional; C: anxious/fearful) and name the disorders in each",
            "Distinguish borderline personality disorder from bipolar disorder and from posttraumatic stress disorder by pattern, course, and triggers",
            "★ Manage borderline personality disorder, including dialectical behavior therapy as first-line treatment, and state the principles of managing self-harm and splitting on the ward",
            "Recognize antisocial personality disorder and distinguish it from conduct disorder and from psychopathy as a construct",
            "Recognize schizoid, schizotypal, and paranoid personality disorders and distinguish each from schizophrenia",
            "Recognize narcissistic, histrionic, avoidant, dependent, and obsessive-compulsive personality disorders by their core interpersonal patterns",
          ],
        },
        {
          title: "Eating disorders",
          items: [
            "★ Diagnose anorexia nervosa, bulimia nervosa, and binge eating disorder using DSM-5-TR criteria, including the weight and behavioral thresholds",
            "Recognize the medical complications of eating disorders, including electrolyte abnormalities, cardiac complications, and bone loss, and state the monitoring required",
            "★ Manage refeeding in a malnourished patient, including the risk of refeeding syndrome, and state the monitoring and replacement strategy",
            "Manage bulimia nervosa with selective serotonin reuptake inhibitors and cognitive behavioral therapy, and state the dental and electrolyte complications",
            "Evaluate an adolescent with suspected eating disorder for secrecy, excessive exercise, and purging behaviors",
          ],
        },
        {
          title: "Somatic symptom, sleep and impulse control disorders",
          items: [
            "★ Distinguish somatic symptom disorder, illness anxiety disorder, and conversion disorder (functional neurological symptom disorder) by their core features and the role of medical evaluation",
            "Distinguish factitious disorder from malingering by the presence or absence of external incentive",
            "Recognize dissociative disorders, including dissociative identity disorder and dissociative amnesia, and state their association with trauma",
            "★ Evaluate insomnia, distinguishing primary insomnia from insomnia secondary to mood, anxiety, substance use, and medical causes, and state the first-line treatment",
            "Recognize narcolepsy, obstructive sleep apnea, and restless legs syndrome and state their diagnostic evaluation and treatment",
            "Recognize impulse control disorders, including intermittent explosive disorder, kleptomania, and pyromania, and state their management principles",
          ],
        },
      ],
    },
    {
      num: "07",
      title: "Child and adolescent psychiatry and neurocognitive disorders",
      blurb: "Childhood-onset disorders and the neurocognitive disorders: delirium versus dementia, the dementias, and their workup and management.",
      groups: [
        {
          title: "Child and adolescent psychiatry",
          items: [
            "★ Diagnose attention-deficit/hyperactivity disorder using DSM-5-TR criteria, including the inattentive and hyperactive-impulsive presentations, and distinguish it from oppositional defiant disorder and learning disorders",
            "Manage attention-deficit/hyperactivity disorder with stimulant and non-stimulant pharmacotherapy and behavioral therapy, and state the monitoring for growth, appetite, sleep, and cardiovascular effects",
            "Recognize autism spectrum disorder by its social communication deficits and restricted, repetitive behaviors, and state the early signs and referral for early intervention",
            "Distinguish conduct disorder from oppositional defiant disorder and state the prognostic significance of early-onset conduct disorder",
            "Recognize tic disorders and Tourette syndrome and distinguish tics from seizures, stereotypies, and chorea",
            "Evaluate separation anxiety disorder and selective mutism in children and state the first-line treatment",
            "Recognize intellectual disability and its causes, and state the assessment and support planning",
            "Evaluate enuresis and encopresis in children, distinguishing primary from secondary causes",
            "Recognize the presentation of depression, anxiety, and psychosis in children and adolescents and state how presentation differs from adults",
            "Screen an adolescent for substance use, eating disorders, and suicidality using validated instruments and state the confidentiality considerations",
          ],
        },
        {
          title: "Neurocognitive disorders",
          items: [
            "★ Distinguish delirium from dementia by onset, course, attention, and level of consciousness, and state the urgent evaluation for delirium",
            "Evaluate delirium, including the common medical causes (infection, medications, metabolic derangement, withdrawal) and the management principles including treating the underlying cause",
            "★ Diagnose major neurocognitive disorder (dementia) using DSM-5-TR criteria and distinguish Alzheimer disease, Lewy body dementia, frontotemporal dementia, and vascular dementia by presentation and course",
            "Recognize the neuropsychiatric features of dementia, including depression, psychosis, and agitation, and state the nonpharmacologic and pharmacologic management",
            "Manage Alzheimer disease with cholinesterase inhibitors and memantine, stating their indications, adverse effects, and monitoring",
            "Recognize Lewy body dementia by its features (visual hallucinations, parkinsonism, fluctuating cognition, sensitivity to antipsychotics) and state the treatment cautions",
            "Evaluate mild neurocognitive impairment and distinguish it from normal aging and from pseudodementia due to depression",
            "Counsel a family on dementia diagnosis, prognosis, safety planning, and caregiver support",
          ],
        },
      ],
    },
    {
      num: "08",
      title: "Psychopharmacology",
      blurb: "Antidepressants, mood stabilizers, antipsychotics, anxiolytics, stimulants, and addiction pharmacotherapy: indications, mechanisms, adverse effects, monitoring, and interactions.",
      groups: [
        {
          title: "Antidepressants and mood stabilizers",
          items: [
            "★ Select first-line pharmacotherapy for major depressive disorder, distinguishing selective serotonin reuptake inhibitors from serotonin-norepinephrine reuptake inhibitors by indication and side-effect profile",
            "Recognize serotonin syndrome by its features (hyperthermia, clonus, agitation, autonomic instability) and state the precipitants and management",
            "State the adverse effects, discontinuation syndrome, and drug interactions of selective serotonin reuptake inhibitors, including hyponatremia and increased bleeding risk",
            "State the indications, adverse effects, and monitoring requirements for tricyclic antidepressants and monoamine oxidase inhibitors, including the dietary restrictions for monoamine oxidase inhibitors",
            "★ Manage lithium therapy, including the therapeutic range, monitoring of renal and thyroid function, signs of toxicity, and drug interactions that raise lithium levels",
            "State the indications, adverse effects, and monitoring for valproate, lamotrigine, and carbamazepine, including teratogenicity and the lamotrigine rash titration",
            "Distinguish the mechanisms of action of antidepressants, mood stabilizers, and antipsychotics at the receptor level",
          ],
        },
        {
          title: "Antipsychotics, anxiolytics, stimulants and addiction pharmacotherapy",
          items: [
            "★ Compare first-generation and second-generation antipsychotics by receptor profile, efficacy, extrapyramidal effects, metabolic effects, and QT prolongation",
            "State the metabolic monitoring required for patients on second-generation antipsychotics, including weight, glucose, lipids, and blood pressure",
            "State the indications, adverse effects, and dependence risks of benzodiazepines and the principles of tapering",
            "State the indications and monitoring for stimulant medications, including cardiovascular screening and growth monitoring in children",
            "★ State the pharmacotherapy of opioid use disorder, including buprenorphine, methadone, and naltrexone, and distinguish their mechanisms, settings, and contraindications",
            "State the pharmacotherapy of nicotine dependence, including varenicline, bupropion, and nicotine replacement, and their contraindications",
            "Recognize drug-drug interactions relevant to psychopharmacology, including cytochrome P450 effects and QT-prolonging combinations",
            "State the washout periods and cross-taper principles when switching between antidepressants, antipsychotics, and monoamine oxidase inhibitors",
          ],
        },
      ],
    },
    {
      num: "09",
      title: "Psychotherapy, emergency psychiatry, legal and ethical issues, and systems",
      blurb: "Psychotherapy modalities, emergency psychiatry and levels of care, legal and ethical issues including commitment and Tarasoff, consultation-liaison psychiatry, and systems of care.",
      groups: [
        {
          title: "Psychotherapy",
          items: [
            "★ Distinguish cognitive behavioral therapy, dialectical behavior therapy, psychodynamic psychotherapy, supportive psychotherapy, interpersonal therapy, and motivational interviewing by their core techniques and indications",
            "State the first-line psychotherapy for major depressive disorder, panic disorder, posttraumatic stress disorder, obsessive-compulsive disorder, and borderline personality disorder",
            "Describe the principles of family therapy and group therapy and state their roles in psychiatric care",
            "State the indications for electroconvulsive therapy and transcranial magnetic stimulation and their adverse effects",
          ],
        },
        {
          title: "Emergency psychiatry",
          items: [
            "★ Manage the acutely agitated patient, including verbal de-escalation, the indications for chemical and physical restraint, and the monitoring required during restraint",
            "State the indications for seclusion and restraint and the documentation and time limits required",
            "Evaluate a patient who presents after a suicide attempt, including medical stabilization, psychiatric assessment, and disposition",
            "State the criteria for inpatient psychiatric admission versus outpatient management and the levels of care (outpatient, intensive outpatient, partial hospitalization, inpatient)",
            "Recognize medical emergencies that present with psychiatric symptoms, including catatonia, neuroleptic malignant syndrome, serotonin syndrome, and delirium",
          ],
        },
        {
          title: "Legal, ethical and systems issues",
          items: [
            "★ State the criteria for involuntary psychiatric hospitalization and the physician's role in the commitment process, including emergency detention and the right to a hearing",
            "State the duty to warn and protect (Tarasoff), including when confidentiality may be breached and to whom the warning is given",
            "State the principles of informed consent in psychiatry and the assessment of decision-making capacity for treatment and for refusal of treatment",
            "Distinguish decisional capacity from legal competence and state who determines each",
            "Describe confidentiality in psychiatry, including its limits (harm to self, harm to others, child abuse, and court orders) and the handling of adolescent confidentiality",
            "State the principles of advance directives and psychiatric advance directives",
          ],
        },
        {
          title: "Consultation-liaison and cross-cutting issues",
          items: [
            "★ Evaluate depression and anxiety in a patient with medical illness, distinguishing primary psychiatric disorder from adjustment to illness and from medication or disease effects",
            "Recognize catatonia in a medically ill patient and state the evaluation and first-line treatment",
            "Recognize the neuropsychiatric side effects of medical drugs, including corticosteroids, interferon, and anticholinergic agents",
            "State the principles of palliative psychiatry, including the assessment of depression, anxiety, and delirium at the end of life",
            "Apply a biopsychosocial formulation to a patient with medical illness and psychiatric symptoms",
            "Identify disparities in mental health care by race, ethnicity, socioeconomic status, and geography, and state how stigma and access barriers change the clinical plan",
            "Describe the roles of the multidisciplinary psychiatric team and the principles of collaborative care in primary care settings",
          ],
        },
      ],
    },
  ],
};

export default psychiatry;
