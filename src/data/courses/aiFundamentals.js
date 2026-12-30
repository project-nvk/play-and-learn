// Complete educational content for Artificial Intelligence — Chapter 1: AI Fundamentals.
// Stored separately from UI components so every lesson can be read, practiced, and tested inside the app.

export const aiFundamentalsContent = {
  'ai-what-is-ai': {
    level: 'Beginner',
    mentorId: 'hermione',
    mentorTip:
      'Think of AI like teaching a student to recognize ideas from examples instead of handing them a giant book of rigid rules.',
    learningObjectives: [
      'Define Artificial Intelligence in plain everyday language.',
      'Tell the difference between rule-based programs, machine learning, and deep learning.',
      'Spot real-world AI systems you already use every day.',
      'Trace a simple Python classifier that turns a rule into a score-based decision.',
    ],
    sections: [
      {
        heading: 'What Is Artificial Intelligence?',
        paragraphs: [
          'Artificial Intelligence (AI) is the field of building computer programs that perform tasks which normally require human intelligence — such as recognizing speech, understanding language, spotting objects in photos, making recommendations, or planning routes.',
          'Crucially, modern AI does not mean a computer is "thinking like a human." Instead, it uses math and data to find patterns and make useful predictions quickly and consistently.',
        ],
        keyTakeaway:
          'Traditional software follows instructions written by humans. AI systems learn patterns from examples to handle messy, real-world inputs.',
      },
      {
        heading: 'Rules vs Machine Learning vs Deep Learning',
        paragraphs: [
          'AI is a broad umbrella. Inside it, three approaches appear again and again — and knowing which one fits a problem is the foundation of building smart tools.',
        ],
        comparison: [
          {
            label: 'Rule-Based Program',
            accent: 'secondary',
            summary: 'Humans hand-write exact if/else rules.',
            example: 'If password length < 8, reject login.',
            strength: 'Predictable, fast, and 100% transparent.',
          },
          {
            label: 'Machine Learning (ML)',
            accent: 'primary',
            summary: 'Learns patterns directly from labeled data.',
            example: 'Predicting house prices from size, rooms, and area.',
            strength: 'Handles fuzzy patterns that are too complex to write as rules.',
          },
          {
            label: 'Deep Learning (DL)',
            accent: 'amber',
            summary: 'Uses multi-layer neural networks for raw media.',
            example: 'Recognizing faces in photos or transcribing live voice notes.',
            strength: 'Learns rich features automatically from images, audio, and text.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Email Spam Filters',
        domain: 'Communication',
        explanation:
          'Instead of blocking one fixed word list, ML models study millions of spam and normal emails to score suspicious messages automatically.',
      },
      {
        title: 'Maps & Traffic Prediction',
        domain: 'Navigation',
        explanation:
          'Navigation apps blend live GPS speeds with historical rush-hour patterns to predict delays before you reach a bottleneck.',
      },
      {
        title: 'Streaming Recommendations',
        domain: 'Media',
        explanation:
          'Music and video apps compare your watch history with listeners who share similar tastes to suggest what you might enjoy next.',
      },
    ],
    codeExample: {
      title: 'Rule-Based Check vs Score-Based Spam Classifier',
      language: 'python',
      code: `# 1. Rigid rule-based check
def rule_based_spam_check(message):
    if "free prize" in message.lower():
        return "Spam"
    return "Safe"

# 2. Simple weighted score (bridge toward Machine Learning)
weights = {
    "free": 2,
    "winner": 3,
    "urgent": 2,
    "claim": 3,
    "meeting": -2,
    "notes": -2,
}

def score_message(message):
    words = message.lower().split()
    score = sum(weights.get(word, 0) for word in words)
    label = "Spam" if score >= 4 else "Safe"
    return score, label

sample = "URGENT winner claim your bonus"
print("Rule-based:", rule_based_spam_check(sample))
score, label = score_message(sample)
print(f"Score-based: score={score}, prediction={label}")`,
      expectedOutput: `Rule-based: Safe
Score-based: score=8, prediction=Spam`,
      steps: [
        {
          lines: 'Lines 2–5',
          title: 'Exact keyword rule',
          explanation:
            'rule_based_spam_check only looks for the exact phrase "free prize". It easily misses slight variations in wording.',
        },
        {
          lines: 'Lines 8–15',
          title: 'Weighted clues dictionary',
          explanation:
            'Instead of one brittle rule, each word carries a positive weight (spam clue) or negative weight (normal work message clue). Real ML algorithms learn weights like these automatically from thousands of examples.',
        },
        {
          lines: 'Lines 17–21',
          title: 'Add clues and decide with a threshold',
          explanation:
            'score_message splits the sentence into lowercase words, sums their weights, and labels the message "Spam" when the score reaches 4 or more.',
        },
        {
          lines: 'Lines 23–26',
          title: 'Compare both approaches',
          explanation:
            'The sample message fools the rigid rule ("free prize" is absent), yet the weighted scorer catches it with score = 8 (urgent: 2 + winner: 3 + claim: 3).',
        },
      ],
    },
    practiceActivity: {
      type: 'classify-approach',
      title: 'Classify the Problem: Rules, ML, or Deep Learning?',
      prompt:
        'Pick the best AI approach for each real-world task to test your intuition.',
      items: [
        {
          id: 'c1',
          scenario: 'Calculating a 10% student discount when a user enters a valid promo code.',
          correct: 'Rule-Based',
          explanation:
            'Exact business formulas have zero ambiguity — a simple if/else rule is cheaper, faster, and always exact.',
        },
        {
          id: 'c2',
          scenario: 'Predicting whether a bank loan applicant might miss a payment using income and credit history.',
          correct: 'Machine Learning',
          explanation:
            'Tabular history with many interacting signals is a classic fit for Machine Learning models.',
        },
        {
          id: 'c3',
          scenario: 'Translating spoken Spanish audio into live English captions during a video call.',
          correct: 'Deep Learning',
          explanation:
            'Raw speech audio and natural language nuance are best handled by multi-layer neural networks.',
        },
        {
          id: 'c4',
          scenario: 'Alerting a user if a password is shorter than 8 characters.',
          correct: 'Rule-Based',
          explanation:
            'Checking string length is a deterministic condition that does not require training data.',
        },
        {
          id: 'c5',
          scenario: 'Detecting tiny tumors inside thousands of hospital MRI scans.',
          correct: 'Deep Learning',
          explanation:
            'Pixel-level medical image recognition relies on convolutional and vision neural networks.',
        },
      ],
    },
    futureApplications: [
      {
        field: 'Personalized Medicine',
        description:
          'Models combine genetics, lab tests, and wearable trends to tailor treatments to each individual patient.',
      },
      {
        field: 'Climate & Grid Forecasting',
        description:
          'AI balances solar and wind supply with city demand in real time to cut energy waste.',
      },
      {
        field: 'Adaptive Tutors',
        description:
          'Educational assistants detect which concepts confuse a learner and customize explanations on the fly.',
      },
    ],
    miniQuiz: [
      {
        question: 'Which approach is best when a rule is exact and never changes, like computing sales tax?',
        options: ['Rule-based program', 'Deep neural network', 'Reinforcement learning agent', 'Image generator'],
        correctIndex: 0,
        explanation:
          'Deterministic math formulas are easiest, fastest, and 100% reliable as straightforward rule-based code.',
      },
      {
        question: 'Why did the score-based spam check outperform the single keyword rule?',
        options: [
          'It deleted the user inbox',
          'It combined multiple weighted clues instead of relying on one exact phrase',
          'It used a quantum computer',
          'It ignored uppercase letters only',
        ],
        correctIndex: 1,
        explanation:
          'Combining multiple clues (weights) lets the system catch messages even when one exact phrase is missing.',
      },
    ],
  },

  'ai-data-features': {
    level: 'Beginner',
    mentorId: 'sherlock',
    mentorTip:
      'A brilliant model fed messy clues still guesses poorly. Observe what information actually predicts the answer!',
    learningObjectives: [
      'Distinguish between raw data, features (inputs), and labels (answers).',
      'Compare structured tabular data with unstructured data like text and images.',
      'Explain why data quality matters more than fancy model names ("garbage in, garbage out").',
      'Experiment with how individual feature weights shift a numerical prediction.',
    ],
    sections: [
      {
        heading: 'Features and Labels: The Ingredients of Learning',
        paragraphs: [
          'Every supervised AI dataset is organized around two core ideas: features and labels. Features are the measurable clues you give a model (such as square footage, number of bedrooms, and neighborhood rating). The label is the target outcome you want to predict (such as the house sale price).',
          'Good data engineering means turning messy raw inputs into clear, honest features — and removing noisy or misleading columns that only confuse the model.',
        ],
        keyTakeaway:
          'Features = clues (inputs X). Label = answer you want to predict (target y).',
      },
      {
        heading: 'Structured vs Unstructured Data',
        paragraphs: [
          'Not all data looks like a neat spreadsheet. Modern AI works across both structured tables and rich unstructured media.',
        ],
        comparison: [
          {
            label: 'Structured Data',
            accent: 'primary',
            summary: 'Rows and columns with clean numeric or category values.',
            example: 'Student attendance, quiz scores, store sales CSV files.',
            strength: 'Easy to filter, inspect, and feed directly into ML models.',
          },
          {
            label: 'Unstructured Data',
            accent: 'secondary',
            summary: 'Free-form text, images, audio clips, and videos.',
            example: 'Product reviews, X-ray scans, podcasts, security video.',
            strength: 'Captures huge real-world richness once converted into numbers/embeddings.',
          },
          {
            label: 'Data Quality Check',
            accent: 'amber',
            summary: 'Missing values, duplicates, and biased samples break accuracy.',
            example: 'Training a plant app only on sunny photos fails at dusk.',
            strength: 'Cleaning data often boosts results more than switching algorithms.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Weather Forecasting',
        domain: 'Earth Science',
        explanation:
          'Features like humidity, barometric pressure, wind speed, and ocean temperature help models predict tomorrow’s rainfall label.',
      },
      {
        title: 'Fraud Detection on Cards',
        domain: 'Finance',
        explanation:
          'Models examine features such as transaction amount, distance from home, time since last purchase, and merchant type to flag unusual activity.',
      },
      {
        title: 'Crop Health Cameras',
        domain: 'Agriculture',
        explanation:
          'Drones turn leaf color, texture, and dryness patterns from raw photos into features that warn farmers early about disease.',
      },
    ],
    codeExample: {
      title: 'Extracting Simple Features & Predicting Price',
      language: 'python',
      code: `# Each house is a dictionary of raw features
houses = [
    {"sqft": 1200, "bedrooms": 2, "location_score": 7},
    {"sqft": 1800, "bedrooms": 3, "location_score": 9},
    {"sqft": 900,  "bedrooms": 1, "location_score": 5},
]

def predict_price(house):
    # Learned-style linear formula (in thousands of dollars)
    base = 40
    size_term = house["sqft"] * 0.12
    room_term = house["bedrooms"] * 18
    area_term = house["location_score"] * 14
    return round(base + size_term + room_term + area_term, 1)

for idx, h in enumerate(houses, start=1):
    est = predict_price(h)
    print(f"House {idx}: {h['sqft']} sqft, {h['bedrooms']} bd -> \${est}k")`,
      expectedOutput: `House 1: 1200 sqft, 2 bd -> $318.0k
House 2: 1800 sqft, 3 bd -> $436.0k
House 3: 900 sqft, 1 bd -> $236.0k`,
      steps: [
        {
          lines: 'Lines 2–6',
          title: 'Represent each example as features',
          explanation:
            'Every dictionary stores one example (row) with three numeric feature columns: sqft, bedrooms, and location_score.',
        },
        {
          lines: 'Lines 8–14',
          title: 'Multiply each feature by its weight',
          explanation:
            'predict_price starts from a baseline value and adds weighted contributions for size, rooms, and area rating — exactly how linear regression works.',
        },
        {
          lines: 'Lines 16–18',
          title: 'Run predictions across the dataset',
          explanation:
            'The loop evaluates each house consistently and prints the estimated label in thousands of dollars.',
        },
      ],
    },
    practiceActivity: {
      type: 'feature-estimator',
      title: 'Interactive Feature Explorer: House Price Estimator',
      prompt:
        'Adjust the input features below and toggle the Location Score feature to see how each clue drives the model prediction.',
    },
    futureApplications: [
      {
        field: 'Digital Twins for Cities',
        description:
          'Thousands of live traffic, air-quality, and energy sensors stream real-time features to simulate urban plans before construction.',
      },
      {
        field: 'Wearable Early-Warning Health',
        description:
          'Continuous heart-rate variability and sleep features spot illness or fatigue days before symptoms feel severe.',
      },
      {
        field: 'Automated Scientific Discovery',
        description:
          'Molecular structure features help AI screen millions of battery and medicine candidates in hours instead of years.',
      },
    ],
    miniQuiz: [
      {
        question: 'In a dataset predicting exam pass/fail from study hours and sleep, what is "pass/fail"?',
        options: ['A feature', 'The label (target)', 'Noise', 'An embedding layer'],
        correctIndex: 1,
        explanation:
          'The outcome you want the model to predict is called the label (or target). Study hours and sleep are the features.',
      },
      {
        question: 'Which statement best describes "garbage in, garbage out"?',
        options: [
          'Larger servers fix biased datasets automatically',
          'Missing or biased training data produces unreliable predictions even with strong algorithms',
          'Deleting all features improves accuracy',
          'Only text data needs cleaning',
        ],
        correctIndex: 1,
        explanation:
          'Even the best model learns whatever patterns exist in its training data — flawed inputs always produce flawed outputs.',
      },
    ],
  },

  'ai-train-test': {
    level: 'Intermediate',
    mentorId: 'yoda',
    mentorTip:
      'Memorize answers, a student may. True understanding, unseen questions reveal.',
    learningObjectives: [
      'Explain why we separate training data from testing data before evaluating a model.',
      'Spot underfitting, balanced generalization, and overfitting from accuracy curves.',
      'Recognize data leakage and why it gives falsely high test scores.',
      'Interpret a basic train/test accuracy split in Python.',
    ],
    sections: [
      {
        heading: 'Why You Never Grade a Model on Its Practice Sheet',
        paragraphs: [
          'Imagine giving a student the exact 20 exam questions the night before and then celebrating when they score 100%. You did not measure whether they understand the subject — only whether they memorized those 20 lines.',
          'In AI, we split our dataset into a training set (typically 70%–80%) that the model learns from, and an unseen test set (20%–30%) locked away until evaluation. When we also need to tune model settings, we carve out a third validation set so the final test remains completely honest.',
        ],
        keyTakeaway:
          'High training accuracy feels good, but unseen test accuracy is what proves a model actually works in the real world.',
      },
      {
        heading: 'Underfitting vs Good Fit vs Overfitting',
        paragraphs: [
          'Finding the sweet spot of model complexity is one of the most practical skills in machine learning.',
        ],
        comparison: [
          {
            label: 'Underfitting (Too Simple)',
            accent: 'secondary',
            summary: 'Misses important patterns in both training and test data.',
            example: 'Trying to fit a curved growth trend with a flat horizontal line.',
            strength: 'Fix: add better features or allow slightly higher model complexity.',
          },
          {
            label: 'Good Generalization',
            accent: 'primary',
            summary: 'Scores strongly on both training examples and unseen test data.',
            example: 'A student who solves new math problems using core concepts.',
            strength: 'Goal: small gap between train score and test score.',
          },
          {
            label: 'Overfitting (Memorized)',
            accent: 'amber',
            summary: 'Scores near 100% on training data but drops sharply on test data.',
            example: 'Memorizing tiny noise specks inside practice images.',
            strength: 'Fix: simplify the model, collect more diverse data, or regularize.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Self-Driving Perception',
        domain: 'Robotics',
        explanation:
          'Testing on sunny daytime roads alone hides failures in heavy rain or fog. Diverse held-out test scenarios catch dangerous overfitting.',
      },
      {
        title: 'Hospital Diagnostics',
        domain: 'Healthcare',
        explanation:
          'If a model sees scans from Hospital A in training and fails at Hospital B due to different camera settings, strict external test sets reveal the gap.',
      },
      {
        title: 'Retail Demand Planning',
        domain: 'Business',
        explanation:
          'Forecasting teams test on future unseen weeks rather than shuffled past days to avoid leaking holiday spikes into training.',
      },
    ],
    codeExample: {
      title: 'Splitting Data & Computing Honest Test Accuracy',
      language: 'python',
      code: `# Each tuple: (study_hours, passed_exam)
dataset = [
    (1, 0), (2, 0), (3, 0), (4, 0), (5, 1),
    (6, 1), (7, 1), (8, 1), (9, 1), (10, 1),
]

# Hold out the last 30% as unseen test examples (simple ordered split demo)
split_index = int(len(dataset) * 0.7)
train_set = dataset[:split_index]
test_set = dataset[split_index:]

# Learn the best simple hour threshold using ONLY the training set
best_threshold = max(
    range(1, 11),
    key=lambda t: sum((1 if hrs >= t else 0) == label for hrs, label in train_set),
)

def accuracy(rows, threshold):
    correct = sum((1 if hrs >= threshold else 0) == label for hrs, label in rows)
    return round((correct / len(rows)) * 100, 1)

print(f"Train size: {len(train_set)}, Test size: {len(test_set)}")
print(f"Learned threshold: >= {best_threshold} hours")
print(f"Train accuracy: {accuracy(train_set, best_threshold)}%")
print(f"Test accuracy:  {accuracy(test_set, best_threshold)}%")`,
      expectedOutput: `Train size: 7, Test size: 3
Learned threshold: >= 5 hours
Train accuracy: 100.0%
Test accuracy:  100.0%`,
      steps: [
        {
          lines: 'Lines 2–5',
          title: 'Compact labeled dataset',
          explanation:
            'Ten examples pair study hours with a binary label: 0 (did not pass) or 1 (passed). In real projects you shuffle randomly before splitting so classes are balanced.',
        },
        {
          lines: 'Lines 8–10',
          title: 'Create a 70/30 train-test split',
          explanation:
            'Slicing at split_index = 7 guarantees the model never touches the final 3 rows while choosing its rule.',
        },
        {
          lines: 'Lines 13–16',
          title: 'Learn strictly on training rows',
          explanation:
            'Only train_set is inspected to discover the optimal study-hour threshold (5 hours). Avoiding test_set prevents data leakage.',
        },
        {
          lines: 'Lines 18–25',
          title: 'Measure both train and test accuracy',
          explanation:
            'Comparing the two percentages reveals whether the model generalized cleanly or dropped sharply on unseen examples.',
        },
      ],
    },
    practiceActivity: {
      type: 'train-test-simulator',
      title: 'Interactive Lab: Train/Test Split & Overfitting Simulator',
      prompt:
        'Slide the Training Split % and Model Complexity to observe how underfitting, balanced generalization, and overfitting show up in the accuracy gap.',
    },
    futureApplications: [
      {
        field: 'Automated AI Safety Audits',
        description:
          'Independent benchmark test suites verify medical and financial AI models against adversarial edge cases before deployment.',
      },
      {
        field: 'Continuous Drift Monitoring',
        description:
          'Production apps compare live predictions against fresh feedback streams to detect when real-world habits shift.',
      },
      {
        field: 'Synthetic Stress-Testing',
        description:
          'Simulators generate rare storms, glitches, and unusual user inputs so robots test safely before entering the wild.',
      },
    ],
    miniQuiz: [
      {
        question: 'A model gets 99% accuracy on training data and 61% accuracy on unseen test data. What is happening?',
        options: ['Underfitting', 'Overfitting', 'Perfect generalization', 'Data compression'],
        correctIndex: 1,
        explanation:
          'A huge gap between high training accuracy and low test accuracy is the classic signature of overfitting — memorizing training details instead of generalizing.',
      },
      {
        question: 'What is "data leakage"?',
        options: [
          'Running out of RAM while training',
          'Accidentally letting test-set information influence training, causing overly optimistic scores',
          'Saving a CSV file in lowercase',
          'Using too few neurons',
        ],
        correctIndex: 1,
        explanation:
          'Whenever clues from the test set sneak into training or tuning, evaluation scores look artificially high and mislead you about real-world performance.',
      },
    ],
  },

  'ai-smart-classifier-project': {
    level: 'Intermediate',
    mentorId: 'tony',
    mentorTip:
      'Time to build! Turning a formula into an interactive decision tool is the exact bridge from theory to real AI engineering.',
    learningObjectives: [
      'Combine features, weights, thresholds, and explainability into one working Python project.',
      'Explain why each input feature nudged the final classification up or down.',
      'Test edge cases directly inside the live browser sandbox before running the script locally.',
      'Brainstorm how to upgrade the project with real historical student data later.',
    ],
    sections: [
      {
        heading: 'Project Brief: Smart Study Readiness Classifier',
        paragraphs: [
          'In this hands-on mini-project, you will build an explainable classifier that predicts whether a student is ready for an exam sprint, needs a quick targeted review, or should rest and recharge first.',
          'Just like a real production AI feature, the classifier does three things: (1) normalizes raw student inputs onto a clean 0–100 scale, (2) combines them using clear feature weights, and (3) returns both a predicted class AND a human-friendly reason explaining which signal mattered most.',
        ],
        keyTakeaway:
          'Great applied AI tools never just print a bare label — they show the inputs, confidence, and reason so humans can trust the recommendation.',
      },
      {
        heading: 'Build Steps',
        paragraphs: [
          '1. Define four measurable features: study_hours (0–10), sleep_hours (4–10), practice_score (0–100), and confidence (1–10).',
          '2. Normalize every feature onto the same 0–100 scale so hours of sleep do not get drowned out by exam percentages.',
          '3. Multiply each normalized feature by its importance weight (totaling 100%) to produce a Readiness Index.',
          '4. Map the score through clear decision thresholds into three actionable categories, and surface the weakest feature as a coaching tip.',
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Duolingo & Study Apps',
        domain: 'EdTech',
        explanation:
          'Adaptive review engines blend accuracy, recency, and difficulty to decide whether to advance you or schedule a refresher.',
      },
      {
        title: 'Sports Readiness Dashboards',
        domain: 'Athletics',
        explanation:
          'Coaches track sleep, training load, and soreness to flag when athletes are primed to compete versus at injury risk.',
      },
      {
        title: 'Loan & Risk Scorecards',
        domain: 'FinTech',
        explanation:
          'Explainable scorecards accompany every decision with reason codes pointing to the strongest and weakest input factors.',
      },
    ],
    codeExample: {
      title: 'Complete Project: Smart Study Readiness Classifier (Python)',
      language: 'python',
      code: `def normalize(value, min_val, max_val):
    clamped = max(min_val, min(max_val, value))
    return ((clamped - min_val) / (max_val - min_val)) * 100

def classify_readiness(study_hours, sleep_hours, practice_score, confidence):
    # Step 1: Normalize all features to 0–100
    features = {
        "Study Hours": normalize(study_hours, 0, 8),
        "Sleep Quality": normalize(sleep_hours, 4, 9),
        "Practice Score": normalize(practice_score, 0, 100),
        "Confidence": normalize(confidence, 1, 10),
    }

    # Step 2: Weighted combination (weights sum to 1.0)
    weights = {
        "Study Hours": 0.25,
        "Sleep Quality": 0.20,
        "Practice Score": 0.40,
        "Confidence": 0.15,
    }

    score = sum(features[name] * weights[name] for name in features)
    weakest = min(features, key=features.get)

    # Step 3: Threshold decision
    if score >= 75:
        label = "Ready to Ace!"
    elif score >= 50:
        label = "Quick Review Recommended"
    else:
        label = "Rest & Rebuild Fundamentals"

    return round(score, 1), label, weakest

score, label, tip_area = classify_readiness(
    study_hours=6,
    sleep_hours=7.5,
    practice_score=84,
    confidence=8,
)
print(f"Readiness Score: {score}/100")
print(f"Prediction: {label}")
print(f"Focus area to boost: {tip_area}")`,
      expectedOutput: `Readiness Score: 78.0/100
Prediction: Ready to Ace!
Focus area to boost: Sleep Quality`,
      steps: [
        {
          lines: 'Lines 1–3',
          title: 'Normalize features onto 0–100',
          explanation:
            'normalize clamps out-of-range values and rescales them uniformly so a 0–100 practice score does not overpower 0–8 study hours.',
        },
        {
          lines: 'Lines 5–21',
          title: 'Assign balanced feature weights',
          explanation:
            'Practice Score carries 40% weight because demonstrated mastery matters most; Study Hours (25%), Sleep (20%), and Confidence (15%) complete the 100% budget.',
        },
        {
          lines: 'Lines 23–34',
          title: 'Explainable prediction & focus tip',
          explanation:
            'Finding the lowest-scoring normalized feature turns a raw number into an actionable suggestion — a core practice in responsible AI design.',
        },
      ],
    },
    practiceActivity: {
      type: 'study-classifier-sandbox',
      title: 'Live Project Sandbox: Test Your Readiness Classifier',
      prompt:
        'Experiment with different student profiles below. This sandbox runs the exact same normalization and weighted scoring logic as the Python project code above.',
    },
    futureApplications: [
      {
        field: 'Upgrade Path: Learn Weights from Data',
        description:
          'Collect anonymized past quiz logs and train logistic regression or a decision tree to replace hand-picked weights with learned ones.',
      },
      {
        field: 'AI Study Copilots',
        description:
          'Combine readiness predictions with conversational AI tutors that automatically switch into gentle hints when sleep or confidence is low.',
      },
      {
        field: 'Human-Centered Explainable AI',
        description:
          'Future regulations increasingly require AI systems in education and healthcare to justify recommendations clearly like our weakest-feature tip.',
      },
    ],
    miniQuiz: [
      {
        question: 'Why did the project normalize all four features onto a 0–100 scale before combining them?',
        options: [
          'To make the code longer',
          'So features measured in small units (like 1–10 confidence) are not drowned out by 0–100 quiz scores',
          'To hide the student’s score',
          'Because Python cannot multiply decimals',
        ],
        correctIndex: 1,
        explanation:
          'Feature scaling ensures weights reflect true importance rather than arbitrary unit sizes.',
      },
    ],
  },

  'ai-fundamentals-quiz': {
    level: 'Beginner to Intermediate',
    mentorId: 'diana',
    mentorTip:
      'Every wrong answer reveals a clue worth remembering. Read the explanation after each question to lock in your mastery!',
    learningObjectives: [
      'Review core distinctions between rule-based code, machine learning, and deep learning.',
      'Confirm mastery of features, labels, data quality, and scaling.',
      'Diagnose overfitting and data leakage accurately in real scenarios.',
    ],
    isQuizNode: true,
    passPercent: 60,
    quizQuestions: [
      {
        question: 'Which approach learns patterns directly from labeled spreadsheets of historical data?',
        options: [
          'Hard-coded if/else script',
          'Machine Learning',
          'Static HTML layout',
          'Manual keyword blocklist',
        ],
        correctIndex: 1,
        explanation:
          'Machine Learning finds mathematical relationships between input features and output labels automatically from historical examples.',
      },
      {
        question: 'You are building a model to predict monthly energy bills using home size, occupants, and outside temperature. What is the monthly energy bill?',
        options: ['The feature', 'The label (target)', 'The validation split', 'Overfitting'],
        correctIndex: 1,
        explanation:
          'The quantity you want to predict is the label (target). Home size, occupants, and temperature are the input features.',
      },
      {
        question: 'Why should a team keep a test dataset completely untouched until final evaluation?',
        options: [
          'To make training run slower',
          'To prevent data leakage and get an honest estimate of unseen real-world accuracy',
          'Because test data must always contain empty cells',
          'To delete features automatically',
        ],
        correctIndex: 1,
        explanation:
          'Holding out unseen test data ensures your score reflects genuine generalization rather than memorization or leaked clues.',
      },
      {
        question: 'A student builds a model that scores 98% on training data but only 58% on new test data. Which issue is occurring?',
        options: ['Overfitting', 'Underfitting', 'Perfect calibration', 'Feature scaling'],
        correctIndex: 0,
        explanation:
          'A sharp drop from near-perfect training accuracy to poor test accuracy signals overfitting: the model memorized training noise instead of learning transferable patterns.',
      },
      {
        question: 'In the Smart Study Readiness Classifier project, what is the main benefit of showing the weakest normalized feature alongside the prediction?',
        options: [
          'It replaces the need for Python',
          'It makes the AI explainable and gives the student a clear, actionable improvement tip',
          'It hides how the score was calculated',
          'It guarantees 100% accuracy on every exam',
        ],
        correctIndex: 1,
        explanation:
          'Explainable outputs turn bare predictions into trustworthy guidance so users understand why a recommendation was made and what to improve next.',
      },
    ],
  },
}
