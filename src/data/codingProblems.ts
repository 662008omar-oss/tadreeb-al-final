import { CodingProblem } from '../types';

export const CODING_PROBLEMS: CodingProblem[] = [
  {
    id: 1,
    badge: 'P01',
    topic: 'conditionals',
    difficulty: 'easy',
    titleEn: 'Student Total Grade & Pass/Fail',
    titleAr: 'حساب مجموع الدرجات والنجاح أو الرسوب',
    statement:
      'Write a program that reads from the user a student grades in TMA, MTA and final exam. The program should calculate the total grade and displays on the screen if the student passed or not. A student passes a course if the total grade is 50 or more.',
    statementAr:
      'اقرأ درجات الطالب في TMA وMTA والامتحان النهائي، ثم احسب المجموع واطبع هل نجح الطالب أم رسب (النجاح من 50 فأكثر).',
    solutionCode: `TMA_Grade = float(input("Enter TMA Grade: "))\nMTA_Grade = float(input("Enter MTA Grade: "))\nFinal_Grade = float(input("Enter Final Grade: "))\n\nTotal_Grades = TMA_Grade + MTA_Grade + Final_Grade\n\nif Total_Grades >= 50:\n    print("You have passed the course")\nelse:\n    print("You have failed the course")`,
    sampleStdin: `15\n20\n30`,
    expectedOutput: `Enter TMA Grade: Enter MTA Grade: Enter Final Grade: You have passed the course`,
    explanationAr:
      'نقرأ الدرجات الثلاث ونحولها إلى أعداد عشرية (في PDF استُخدمت eval(input())، لكن float(input()) أكثر أماناً في Python 3)، ثم نجمعها ونختبر الشرط >= 50.',
    pdfNote: 'ملاحظة: في ملف PDF (صفحة 10) كُتبت كلمة "falied" بخطأ إملائي بدلاً من "failed".',
  },
  {
    id: 2,
    badge: 'P02',
    topic: 'conditionals',
    difficulty: 'easy',
    titleEn: 'Guess the Winning Number (7)',
    titleAr: 'تخمين الرقم الفائز (7)',
    statement:
      'Write a program that asks the user to enter a certain number, if the number was 7, then print a message that shows that he has won otherwise print a message that shows that the user has lost and shows the winning number which is 7.',
    statementAr:
      'اطلب من المستخدم إدخال رقم؛ إذا كان 7 اطبع رسالة فوز، وإلا اطبع رسالة خسارة مع إظهار الرقم الفائز (7).',
    solutionCode: `WinningNum = 7\n\nNum = float(input("Enter a number: "))\nif Num == WinningNum:\n    print("You have won")\nelse:\n    print("You have lost")\n    print("The winning number is 7")`,
    sampleStdin: `5`,
    expectedOutput: `You have lost\nThe winning number is 7`,
    explanationAr:
      'نستخدم == للمقارنة بين الرقم المُدخل والرقم الثابت 7، وإذا لم يتحقق الشرط نطبع سطري الخسارة في فرع else.',
    pdfNote: 'ملاحظة: في PDF (صفحة 10) كُتبت WiningNum و wining بحرف n واحد.',
  },
  {
    id: 3,
    badge: 'P03',
    topic: 'conditionals',
    difficulty: 'easy',
    titleEn: 'Odd or Even Integer',
    titleAr: 'تحديد العدد الزوجي أم الفردي',
    statement:
      'Write a program that reads from the user an integer and displays on the screen a message if this integer is odd or even.',
    statementAr: 'اقرأ عدداً صحيحاً من المستخدم واطبع ما إذا كان زوجياً (even) أم فردياً (odd).',
    solutionCode: `x = int(input("Enter an integer: "))\nif x % 2 == 0:\n    print("This integer is an even number")\nelse:\n    print("This integer is an odd number")`,
    sampleStdin: `14`,
    expectedOutput: `This integer is an even number`,
    explanationAr:
      'معامل باقي القسمة % يتحقق إن كان العدد يقبل القسمة على 2 بدون باقٍ (== 0 فهو زوجي، وإلا فهو فردي).',
  },
  {
    id: 4,
    badge: 'P04',
    topic: 'conditionals',
    difficulty: 'easy',
    titleEn: 'Divisible by Both 2 and 3',
    titleAr: 'قابلية القسمة على 2 و3 معاً',
    statement:
      'Write a program that reads from the user an integer and displays on the screen a message if this integer is divisible by both 2 and 3 or not.',
    statementAr: 'اقرأ عدداً صحيحاً واطبع إن كان يقبل القسمة على 2 و3 معاً أم لا.',
    solutionCode: `Number = int(input("Enter an integer: "))\nif Number % 2 == 0 and Number % 3 == 0:\n    print("This number is divisible by both 2 and 3")\nelse:\n    print("This number is not divisible by both 2 and 3")`,
    sampleStdin: `12`,
    expectedOutput: `This number is divisible by both 2 and 3`,
    explanationAr:
      'نربط شرطي باقي القسمة على 2 وعلى 3 بالمعامل المنطقي and لضمان تحقق الشرطين معاً.',
  },
  {
    id: 5,
    badge: 'P05',
    topic: 'conditionals',
    difficulty: 'easy',
    titleEn: 'Positive, Negative, or Zero',
    titleAr: 'موجب أم سالب أم صفر',
    statement:
      'Write a program that reads from the user an integer and displays on the screen a message if this integer is positive, negative or zero.',
    statementAr: 'اقرأ عدداً صحيحاً واطبع إن كان موجباً أو سالباً أو صفراً.',
    solutionCode: `Number = int(input("Enter an integer: "))\nif Number > 0:\n    print("This number is positive")\nelif Number < 0:\n    print("This number is negative")\nelse:\n    print("This number is zero")`,
    sampleStdin: `-8`,
    expectedOutput: `This number is negative`,
    explanationAr:
      'سلسلة if / elif / else مثالية للتصنيف إلى ثلاث حالات متنافية: أكبر من 0، أقل من 0، أو يساوي 0.',
  },
  {
    id: 6,
    badge: 'P06',
    topic: 'conditionals',
    difficulty: 'medium',
    titleEn: 'Triangle Area with Validation',
    titleAr: 'مساحة المثلث مع التحقق من القيم',
    statement:
      'Write a program that reads from the user the base and the height of a triangle. Area = 1/2 * base * height. Note: if the base or height is zero or negative the program should print an error message and the area should not be calculated.',
    statementAr:
      'اقرأ قاعدة المثلث وارتفاعه واحسب المساحة. إذا كانت القاعدة أو الارتفاع صفراً أو سالباً فاطبع رسالة خطأ ولا تحسب المساحة.',
    solutionCode: `Base = float(input("Enter the base of the triangle: "))\nHeight = float(input("Enter the height of the triangle: "))\n\nif Base <= 0:\n    print("Error - The base should be greater than zero and positive")\nelif Height <= 0:\n    print("Error - The height should be greater than zero and positive")\nelse:\n    Area = 1/2 * Base * Height\n    print("The area of the triangle is:", Area)`,
    sampleStdin: `10\n6`,
    expectedOutput: `The area of the triangle is: 30.0`,
    explanationAr:
      'نختبر صلاحية القاعدة ثم الارتفاع أولاً؛ وفي حالة else فقط (عندما يكون الاثنان موجبين) نحسب ونطبع المساحة.',
  },
  {
    id: 7,
    badge: 'P07',
    topic: 'conditionals',
    difficulty: 'medium',
    titleEn: 'Celsius / Fahrenheit Converter',
    titleAr: 'تحويل الحرارة بين مئوي وفهرنهايت',
    statement:
      'Ask the user for a temperature. Then ask them what units, Celsius or Fahrenheit, the temperature is in. Convert using F = 9C/5 + 32 and C = 5(F-32)/9.',
    statementAr: 'اطلب درجة الحرارة ثم وحدتها (C أو F) وحوّلها إلى الوحدة الأخرى باستخدام المعادلتين.',
    solutionCode: `Temperature = float(input("Enter the temperature: "))\nunit = input("Enter the unit: C/F: ")\n\nif unit == "C":\n    fahrenheit = 9/5 * Temperature + 32\n    print(Temperature, "Celsius is", fahrenheit, "Fahrenheit")\nelse:\n    celsius = 5/9 * (Temperature - 32)\n    print(Temperature, "Fahrenheit is", celsius, "Celsius")`,
    sampleStdin: `100\nC`,
    expectedOutput: `100.0 Celsius is 212.0 Fahrenheit`,
    explanationAr:
      'إذا أدخل المستخدم C نستخدم معادلة التحويل إلى فهرنهايت، وإلا نحول من فهرنهايت إلى مئوي (يفضل أحياناً استخدام unit.upper() لدعم الحروف الصغيرة أيضاً).',
    pdfNote: 'ملاحظة: في PDF (صفحة 11) كُتب اسم المتغير fahernhiet.',
  },
  {
    id: 8,
    badge: 'P08',
    topic: 'conditionals',
    difficulty: 'medium',
    titleEn: 'Compare Areas of Two Triangles',
    titleAr: 'مقارنة مساحتي مثلثين',
    statement:
      'Write a program that reads the bases and heights of two triangles, calculates and prints both areas, then prints which triangle has a larger area or if they have the same area.',
    statementAr: 'اقرأ قاعدة وارتفاع مثلثين، احسب واطبع المساحتين، ثم حدد أيهما أكبر أو إن كانتا متساويتين.',
    solutionCode: `BaseLength1 = float(input("Enter the base length of the first triangle: "))\nHeightLength1 = float(input("Enter the height length of the first triangle: "))\n\nBaseLength2 = float(input("Enter the base length of the second triangle: "))\nHeightLength2 = float(input("Enter the height length of the second triangle: "))\n\nAreaFirstTriangle = 1/2 * BaseLength1 * HeightLength1\nprint("The Area of the first triangle is:", AreaFirstTriangle)\n\nAreaSecondTriangle = 1/2 * BaseLength2 * HeightLength2\nprint("The Area of the second triangle is:", AreaSecondTriangle)\n\nif AreaFirstTriangle > AreaSecondTriangle:\n    print("The Area of the first triangle is larger than the second triangle")\nelif AreaFirstTriangle < AreaSecondTriangle:\n    print("The Area of the second triangle is larger than the first triangle")\nelse:\n    print("The Area of the first triangle is equal to the second triangle")`,
    sampleStdin: `10\n4\n5\n8`,
    expectedOutput: `The Area of the first triangle is: 20.0\nThe Area of the second triangle is: 20.0\nThe Area of the first triangle is equal to the second triangle`,
    explanationAr:
      'نحسب كل مساحة بشكل مستقل ثم نقارن بينهما باستخدام if / elif / else.',
    pdfNote:
      'تصحيح خطأ PDF (صفحة 12): في فرع else بالمصدر طُبعت "equal to the first triangle" بدلاً من "equal to the second triangle".',
  },
  {
    id: 9,
    badge: 'P09',
    topic: 'conditionals',
    difficulty: 'medium',
    titleEn: 'AOU Student Academic Status',
    titleAr: 'الحالة الأكاديمية لطالب AOU',
    statement:
      'Academic status of AOU students: "Regular" if GPA >= 2; "Warned" if GPA < 2 and warnings < 5; "Dismissed" if GPA < 2 and warnings == 5. Write a program to print the status.',
    statementAr:
      'اطبع الحالة الأكاديمية للطالب: منتظم (Regular) إذا المعدل >= 2، منذر (Warned) إذا المعدل < 2 والإنذارات < 5، مفصول (Dismissed) إذا المعدل < 2 والإنذارات = 5.',
    solutionCode: `GPA = float(input("Enter GPA: "))\nWarnings = int(input("Enter the number of warnings: "))\n\nif GPA >= 2:\n    print("Regular")\nelif GPA < 2 and Warnings < 5:\n    print("Warned")\nelse:\n    print("Dismissed")`,
    sampleStdin: `1.8\n3`,
    expectedOutput: `Warned`,
    explanationAr:
      'فحص GPA >= 2 أولاً يعالج حالة Regular مباشرة، ثم الشرط المركب يتحقق من حالة Warned، وما عدا ذلك Dismissed.',
  },
  {
    id: 10,
    badge: 'P10',
    topic: 'math',
    difficulty: 'easy',
    titleEn: 'Centimeters to Inches (Rounded)',
    titleAr: 'التحويل من سنتيمتر إلى إنش مع التقريب',
    statement:
      'Ask the user to enter a length in centimeters. If negative, print invalid message. Otherwise convert to inches (2.54 cm/inch) rounded to 3 decimal places.',
    statementAr: 'اقرأ طولاً بالسنتيمتر؛ إذا كان سالباً اطبع تنبيهاً، وإلا حوّله لإنش مقرّباً لثلاث خانات عشرية.',
    solutionCode: `length = float(input("Enter the length in Centimeters: "))\nif length < 0:\n    print("Length should be positive!!")\nelse:\n    inch = length / 2.54\n    print(length, "Centimeters is:", round(inch, 3), "Inches")`,
    sampleStdin: `10`,
    expectedOutput: `10.0 Centimeters is: 3.937 Inches`,
    explanationAr:
      'كما ذُكر في تعليق ملف PDF: إذا طُلب منك التقريب نستخدم round(value, 3) لتحديد 3 خانات عشرية.',
  },
  {
    id: 11,
    badge: 'P11',
    topic: 'loops',
    difficulty: 'easy',
    titleEn: 'Multiplication Table for 6',
    titleAr: 'جدول ضرب الرقم 6',
    statement: 'Write a program that prints the multiplication table for 6 from 1 x 6 = 6 up to 12 x 6 = 72.',
    statementAr: 'اطبع جدول ضرب الرقم 6 من 1 إلى 12.',
    solutionCode: `x = 6\nfor i in range(1, 13):\n    print(i, "*", x, "=", i * x)`,
    sampleStdin: `(no input)`,
    expectedOutput: `1 * 6 = 6\n2 * 6 = 12\n3 * 6 = 18\n...\n12 * 6 = 72`,
    explanationAr:
      'نستخدم range(1, 13) حتى يشمل الرقم 12 لأن نهاية range دائماً غير مشمولة.',
  },
  {
    id: 12,
    badge: 'P12',
    topic: 'loops',
    difficulty: 'easy',
    titleEn: 'All Odd Numbers from 1 to 100',
    titleAr: 'طباعة الأعداد الفردية من 1 إلى 100',
    statement: 'Write a program that prints all odd numbers from 1 to 100.',
    statementAr: 'اطبع جميع الأعداد الفردية من 1 إلى 100.',
    solutionCode: `for i in range(1, 100, 2):\n    print(i)`,
    sampleStdin: `(no input)`,
    expectedOutput: `1\n3\n5\n...\n99`,
    explanationAr:
      'البدء بـ 1 مع خطوة 2 يمر مباشرة على كل الأعداد الفردية دون الحاجة لجملة if داخل الحلقة.',
  },
  {
    id: 13,
    badge: 'P13',
    topic: 'loops',
    difficulty: 'easy',
    titleEn: 'Sum of Numbers Between Two Integers',
    titleAr: 'مجموع الأعداد بين عددين (شاملاً الطرفين)',
    statement:
      'Write a program that prompts the user to enter 2 integers, finds and prints the sum of all numbers between these two numbers (inclusive).',
    statementAr: 'اقرأ عددين صحيحين واحسب واطبع مجموع جميع الأعداد بينهما بما فيهما.',
    solutionCode: `x = int(input("Enter a number: "))\ny = int(input("Enter another number: "))\ntotal = 0\nfor i in range(x, y + 1):\n    total = total + i\nprint(total)`,
    sampleStdin: `3\n7`,
    expectedOutput: `25`,
    explanationAr:
      'نمرر y + 1 كقيمة توقف في range حتى يشمل العدد الثاني y (3+4+5+6+7 = 25).',
  },
  {
    id: 14,
    badge: 'P14',
    topic: 'loops',
    difficulty: 'medium',
    titleEn: 'Maximum of 10 Positive Numbers',
    titleAr: 'أكبر عدد بين 10 أعداد موجبة',
    statement:
      'Write a program that prompts the user to enter 10 positive numbers, finds and prints the biggest number entered by the user.',
    statementAr: 'اطلب من المستخدم إدخال 10 أعداد موجبة ثم اطبع أكبر عدد بينها.',
    solutionCode: `Max = 0\nfor i in range(0, 10):\n    Num = float(input("Enter a number: "))\n    if Num > Max:\n        Max = Num\nprint(Max)`,
    sampleStdin: `4 12 7 25 9 3 18 11 2 6`,
    expectedOutput: `25.0`,
    explanationAr:
      'نبدأ بـ Max = 0 (مناسب للأعداد الموجبة)، وكلما أُدخل عدد أكبر من Max نحدّث قيمته.',
  },
  {
    id: 15,
    badge: 'P15',
    topic: 'loops',
    difficulty: 'medium',
    titleEn: 'Minimum of 10 Positive Numbers',
    titleAr: 'أصغر عدد بين 10 أعداد موجبة',
    statement:
      'Write a program that prompts the user to enter 10 positive numbers, finds and prints the smallest number entered by the user.',
    statementAr: 'اطلب من المستخدم إدخال 10 أعداد موجبة ثم اطبع أصغر عدد بينها.',
    solutionCode: `Small = float(input("Enter a positive number: "))\nfor i in range(0, 9):\n    Num = float(input("Enter a positive number: "))\n    if Num < Small:\n        Small = Num\nprint(Small)`,
    sampleStdin: `14 8 22 5 19 30 9 11 7 15`,
    expectedOutput: `5.0`,
    explanationAr:
      'نقرأ الرقم الأول أولاً ونضعه في Small، ثم ندور 9 مرات فقط (range(0, 9)) ليصبح الإجمالي 10 أرقام.',
  },
  {
    id: 16,
    badge: 'P16',
    topic: 'loops',
    difficulty: 'medium',
    titleEn: 'Count Positives, Negatives, and Zeros',
    titleAr: 'عدّ الأعداد الموجبة والسالبة والأصفار',
    statement:
      'Write a program that prompts the user to enter 10 numbers, counts and prints the number of positive numbers, negative numbers, and zeros.',
    statementAr: 'اقرأ 10 أعداد واحسب واطبع عدد الموجب والسالب والأصفار.',
    solutionCode: `CountPositive = 0\nCountNegative = 0\nCountZeros = 0\n\nfor i in range(0, 10):\n    Num = float(input("Enter a number: "))\n    if Num > 0:\n        CountPositive += 1\n    elif Num < 0:\n        CountNegative += 1\n    else:\n        CountZeros += 1\n\nprint("There are", CountPositive, "positive numbers,", CountNegative, "negative numbers and", CountZeros, "zeros")`,
    sampleStdin: `5 -2 0 8 -9 0 3 1 -4 7`,
    expectedOutput: `There are 5 positive numbers, 3 negative numbers and 2 zeros`,
    explanationAr:
      'نستخدم ثلاثة عدادات مستقلة تبدأ بصفر ونزيد العداد المناسب حسب إشارة الرقم في كل تكرار.',
    pdfNote:
      'تنبيه خطأ في PDF (صفحة 14): السؤال يطلب 10 أرقام لكن كود المصدر كتب range(0,9) (9 أرقام فقط)! هنا تم تصحيحها إلى range(0, 10).',
  },
  {
    id: 17,
    badge: 'P17',
    topic: 'loops',
    difficulty: 'hard',
    titleEn: 'Max & Min Until 0 (Sentinel Loop)',
    titleAr: 'أكبر وأصغر عدد حتى إدخال صفر',
    statement:
      'Write a program that prompts the user to enter positive integers (0 to stop). The program should print the maximum integer and the minimum integer entered by the user.',
    statementAr: 'اقرأ أعداداً صحيحة موجبة حتى يدخل المستخدم 0، ثم اطبع أكبر وأصغر عدد.',
    solutionCode: `Max = 0\nNum = int(input("Enter a positive integer: "))\nMin = Num\nwhile Num > 0 and Num != 0:\n    if Num > Max:\n        Max = Num\n    elif Num < Min:\n        Min = Num\n    Num = int(input("Enter the next positive integer: "))\n\nprint("The maximum integer is:", Max)\nprint("The minimum integer is:", Min)`,
    sampleStdin: `8\n3\n15\n5\n0`,
    expectedOutput: `The maximum integer is: 15\nThe minimum integer is: 3`,
    explanationAr:
      'مثال على حلقة التوقف بقيمة حارسة (sentinel value = 0): نقرأ أول رقم قبل while لتهيئة Min، ثم نقرأ التالي في نهاية كل دورة.',
    pdfNote: 'ملاحظة: إذا أدخل المستخدم 0 من البداية فسيطبع Max=0 و Min=0 في كود المصدر.',
  },
  {
    id: 18,
    badge: 'P18',
    topic: 'loops',
    difficulty: 'medium',
    titleEn: 'Count Odd & Even Until 0',
    titleAr: 'عدّ الفردي والزوجي حتى إدخال صفر',
    statement:
      'Write a program that prompts the user to enter positive integers (0 to stop). The program should count and print the number of odd integers and even integers entered by the user.',
    statementAr: 'اقرأ أعداداً صحيحة موجبة حتى إدخال 0، ثم احسب واطبع عدد الأعداد الفردية والزوجية.',
    solutionCode: `Odd_Count = 0\nEven_Count = 0\nNum = int(input("Enter a number or zero to stop: "))\n\nwhile Num != 0:\n    if Num % 2 == 0:\n        Even_Count += 1\n    else:\n        Odd_Count += 1\n    Num = int(input("Enter a number or zero to stop: "))\n\nprint("There are", Odd_Count, "odd numbers and", Even_Count, "even numbers")`,
    sampleStdin: `4\n7\n2\n9\n11\n0`,
    expectedOutput: `There are 3 odd numbers and 2 even numbers`,
    explanationAr:
      'نختبر الرقم قبل إدخاله في العداد ما دام Num != 0 حتى لا يُحتسب الصفر نفسه كعدد زوجي.',
  },
  {
    id: 19,
    badge: 'P19',
    topic: 'strings',
    difficulty: 'medium',
    titleEn: 'Count Words Starting with "a" ("finish" to stop)',
    titleAr: 'عدّ الكلمات التي تبدأ بحرف a حتى كلمة finish',
    statement:
      'Write a program that reads words ("finish" to stop). The program should count and print the number of words that start with character "a".',
    statementAr: 'اقرأ كلمات من المستخدم حتى يكتب "finish"، ثم اطبع عدد الكلمات التي تبدأ بالحرف "a".',
    solutionCode: `a_Start_Count = 0\nWord = input("Enter a word or type finish to stop: ")\n\nwhile Word != "finish":\n    if Word and Word[0] == "a":\n        a_Start_Count += 1\n    Word = input("Enter another word or type finish to stop: ")\n\nprint(a_Start_Count)`,
    sampleStdin: `apple\nbanana\navocado\nhello\nfinish`,
    expectedOutput: `2`,
    explanationAr:
      'نفحص أول حرف من الكلمة باستخدام Word[0] == "a"، ونستمر في القراءة حتى تكون الكلمة "finish".',
  },
  {
    id: 20,
    badge: 'P20',
    topic: 'strings',
    difficulty: 'hard',
    titleEn: 'Count Words Starting with "a" in a Sentence',
    titleAr: 'عدّ الكلمات التي تبدأ بحرف a في جملة',
    statement:
      'Write a program that reads from the user a sentence. The program should count and print the number of words that start with character "a".',
    statementAr: 'اقرأ جملة من المستخدم ثم احسب واطبع عدد الكلمات التي تبدأ بالحرف "a".',
    solutionCode: `a_Start_Count = 0\nsentence = input("Enter a sentence: ")\n\nfor Word in sentence.split():\n    if Word[0] == "a":\n        a_Start_Count += 1\n\nprint(a_Start_Count)`,
    sampleStdin: `ali and ahmad are eating apples`,
    expectedOutput: `5`,
    explanationAr:
      'استخدام sentence.split() يقسم الجملة إلى قائمة كلمات ثم نفحص أول حرف Word[0] لكل كلمة في حلقة for.',
    pdfNote:
      'تنبيه خطأ في PDF (صفحة 15): السؤال يطلب قراءة جملة، بينما كود المصدر قرأ 9 كلمات منفصلة بـ for i in range(0,9). تم عرض الحل الصحيح للجملة باستخدام split().',
  },
];
