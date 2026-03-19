export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct answer in options array
  topic: string;
  subtopic: string;
  isDynamic?: boolean; // For questions where answers vary (like current officials)
  dynamicType?: 'governor' | 'senator' | 'representative' | 'president' | 'vicePresident' | 'speaker' | 'chiefJustice' | 'stateCapital' | 'stateGovernor';
}

export const citizenshipQuestions: Question[] = [
  // AMERICAN GOVERNMENT - Principles of American Democracy
  {
    id: 1,
    question: "What is the supreme law of the land?",
    options: ["The Constitution", "The Declaration of Independence", "The Bill of Rights", "The Articles of Confederation"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 2,
    question: "What does the Constitution do?",
    options: ["Sets up the government", "Defines the government", "Protects basic rights of Americans", "All of the above"],
    correctAnswer: 3,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 3,
    question: "The idea of self-government is in the first three words of the Constitution. What are these words?",
    options: ["We the People", "In God We Trust", "We Stand United", "Liberty and Justice"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 4,
    question: "What is an amendment?",
    options: ["A change to the Constitution", "A new law passed by Congress", "A presidential order", "A Supreme Court decision"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 5,
    question: "What do we call the first ten amendments to the Constitution?",
    options: ["The Bill of Rights", "The Declaration of Rights", "The First Amendments", "The Freedom Amendments"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 6,
    question: "What is one right or freedom from the First Amendment?",
    options: ["Right to bear arms", "Freedom of speech", "Right to vote", "Right to a fair trial"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 7,
    question: "How many amendments does the Constitution have?",
    options: ["10", "21", "27", "50"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 8,
    question: "What did the Declaration of Independence do?",
    options: ["Declared our independence from Great Britain", "Declared our independence from France", "Established the United States government", "Created the Constitution"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 9,
    question: "What are two rights in the Declaration of Independence?",
    options: ["Life and liberty", "Liberty and the pursuit of happiness", "Life and the right to vote", "Life and property"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 10,
    question: "What is freedom of religion?",
    options: ["You can practice any religion, or not practice a religion", "You must practice a religion", "You can only practice Christianity", "The government chooses your religion"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 11,
    question: "What is the economic system in the United States?",
    options: ["Communist economy", "Socialist economy", "Capitalist economy", "Mixed economy"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 12,
    question: "What is the 'rule of law'?",
    options: ["Everyone must follow the law", "Leaders are above the law", "Laws can be ignored by the wealthy", "Only citizens must follow the law"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },

  // AMERICAN GOVERNMENT - System of Government
  {
    id: 13,
    question: "Name one branch or part of the government.",
    options: ["Congress", "The President", "The courts (Supreme Court)", "All of the above"],
    correctAnswer: 3,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 14,
    question: "What stops one branch of government from becoming too powerful?",
    options: ["Checks and balances", "The President", "The Supreme Court", "The military"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 15,
    question: "Who is in charge of the executive branch?",
    options: ["The Speaker of the House", "The President", "The Chief Justice", "The Vice President"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 16,
    question: "Who makes federal laws?",
    options: ["The President", "The Supreme Court", "Congress", "The states"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 17,
    question: "What are the two parts of the U.S. Congress?",
    options: ["The House and the President", "The Senate and House of Representatives", "The Supreme Court and the Senate", "The Senate and the President"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 18,
    question: "How many U.S. Senators are there?",
    options: ["50", "100", "435", "535"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 19,
    question: "We elect a U.S. Senator for how many years?",
    options: ["2 years", "4 years", "6 years", "8 years"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 20,
    question: "Who is one of your state's U.S. Senators now?",
    options: ["Answers will vary by state", "The Governor", "The Representative", "The Mayor"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government",
    isDynamic: true,
    dynamicType: 'senator'
  },
  {
    id: 21,
    question: "The House of Representatives has how many voting members?",
    options: ["100", "435", "50", "538"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 22,
    question: "We elect a U.S. Representative for how many years?",
    options: ["2 years", "4 years", "6 years", "8 years"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 23,
    question: "Name your U.S. Representative.",
    options: ["Answers will vary by district", "The Governor", "Your Senator", "The Mayor"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government",
    isDynamic: true,
    dynamicType: 'representative'
  },
  {
    id: 24,
    question: "Who does a U.S. Senator represent?",
    options: ["Only their political party", "All people of the state", "Only people who voted for them", "The President"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 25,
    question: "Why do some states have more Representatives than other states?",
    options: ["They have more land area", "They have more people", "They were original colonies", "They have more cities"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 26,
    question: "We elect a President for how many years?",
    options: ["4 years", "6 years", "8 years", "Life"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 27,
    question: "In what month do we vote for President?",
    options: ["January", "November", "December", "October"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 28,
    question: "What is the name of the President of the United States now?",
    options: ["Donald J. Trump", "Joe Biden", "Barack Obama", "George Washington"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government",
    isDynamic: true,
    dynamicType: 'president'
  },
  {
    id: 29,
    question: "What is the name of the Vice President of the United States now?",
    options: ["JD Vance", "Kamala Harris", "Mike Pence", "Joe Biden"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government",
    isDynamic: true,
    dynamicType: 'vicePresident'
  },
  {
    id: 30,
    question: "If the President can no longer serve, who becomes President?",
    options: ["The Speaker of the House", "The Vice President", "The Chief Justice", "The Secretary of State"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 31,
    question: "If both the President and the Vice President can no longer serve, who becomes President?",
    options: ["The Secretary of State", "The Chief Justice", "The Speaker of the House", "The oldest Senator"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 32,
    question: "Who is the Commander in Chief of the military?",
    options: ["The Vice President", "The Secretary of Defense", "The President", "The Chief Justice"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 33,
    question: "Who signs bills to become laws?",
    options: ["The Speaker of the House", "The Vice President", "The President", "The Chief Justice"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 34,
    question: "Who vetoes bills?",
    options: ["The President", "The Senate", "The Supreme Court", "The House of Representatives"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 35,
    question: "What does the President's Cabinet do?",
    options: ["Makes laws", "Advises the President", "Interprets laws", "Commands the military"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 36,
    question: "What are two Cabinet-level positions?",
    options: ["Attorney General and Secretary of State", "President and Vice President", "Speaker and Chief Justice", "Governor and Mayor"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 37,
    question: "What does the judicial branch do?",
    options: ["Makes laws", "Enforces laws", "Reviews and interprets laws", "Collects taxes"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 38,
    question: "What is the highest court in the United States?",
    options: ["The Court of Appeals", "The District Court", "The Supreme Court", "The Federal Court"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 39,
    question: "How many justices are on the Supreme Court?",
    options: ["7", "8", "9", "10"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 40,
    question: "Who is the Chief Justice of the United States now?",
    options: ["John Roberts", "Clarence Thomas", "Sonia Sotomayor", "Neil Gorsuch"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government",
    isDynamic: true,
    dynamicType: 'chiefJustice'
  },
  {
    id: 41,
    question: "Under our Constitution, some powers belong to the federal government. What is one power of the federal government?",
    options: ["To print money", "To declare war", "To create an army", "All of the above"],
    correctAnswer: 3,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 42,
    question: "Under our Constitution, some powers belong to the states. What is one power of the states?",
    options: ["Print money", "Declare war", "Provide schooling and education", "Create an army"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 43,
    question: "Who is the Governor of your state now?",
    options: ["Answers will vary by state", "The President", "Your Senator", "Your Representative"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government",
    isDynamic: true,
    dynamicType: 'governor'
  },
  {
    id: 44,
    question: "What is the capital of your state?",
    options: ["Answers will vary by state", "Washington, D.C.", "New York City", "Los Angeles"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government",
    isDynamic: true,
    dynamicType: 'stateCapital'
  },
  {
    id: 45,
    question: "What are the two major political parties in the United States?",
    options: ["Democratic and Republican", "Libertarian and Green", "Independent and Reform", "Conservative and Liberal"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 46,
    question: "What is the political party of the President now?",
    options: ["Democratic Party", "Republican Party", "Independent Party", "Green Party"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government",
    isDynamic: true,
    dynamicType: 'president'
  },
  {
    id: 47,
    question: "What is the name of the Speaker of the House of Representatives now?",
    options: ["Mike Johnson", "Nancy Pelosi", "Kevin McCarthy", "Paul Ryan"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government",
    isDynamic: true,
    dynamicType: 'speaker'
  },

  // AMERICAN GOVERNMENT - Rights and Responsibilities
  {
    id: 48,
    question: "There are four amendments to the Constitution about who can vote. Describe one of them.",
    options: ["Citizens 18 and older can vote", "Only men can vote", "Only property owners can vote", "Only those who pass a test can vote"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 49,
    question: "What is one responsibility that is only for United States citizens?",
    options: ["Pay taxes", "Serve on a jury", "Obey laws", "Work"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 50,
    question: "Name one right only for United States citizens.",
    options: ["Freedom of speech", "Right to vote in a federal election", "Freedom of religion", "Right to bear arms"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 51,
    question: "What are two rights of everyone living in the United States?",
    options: ["Freedom of expression and freedom of speech", "Right to vote and right to bear arms", "Right to a jury trial and right to vote", "Right to run for office and right to vote"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 52,
    question: "What do we show loyalty to when we say the Pledge of Allegiance?",
    options: ["The President", "The United States", "The Constitution", "The Flag"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 53,
    question: "What is one promise you make when you become a United States citizen?",
    options: ["Never travel outside the U.S.", "Give up loyalty to other countries", "Vote in every election", "Join the military"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 54,
    question: "How old do citizens have to be to vote for President?",
    options: ["16 years old", "18 years old", "21 years old", "25 years old"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 55,
    question: "What are two ways that Americans can participate in their democracy?",
    options: ["Vote and join a political party", "Pay taxes and work", "Serve in the military and pay taxes", "Obey laws and work"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 56,
    question: "When is the last day you can send in federal income tax forms?",
    options: ["January 1", "April 15", "July 4", "November 5"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 57,
    question: "When must all men register for the Selective Service?",
    options: ["At age 16", "At age 18", "At age 21", "When they graduate high school"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },

  // AMERICAN HISTORY - Colonial Period and Independence
  {
    id: 58,
    question: "What is one reason colonists came to America?",
    options: ["For lower taxes", "For freedom", "For better healthcare", "To escape the law"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 59,
    question: "Who lived in America before the Europeans arrived?",
    options: ["African peoples", "American Indians", "Asian peoples", "Mexican peoples"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 60,
    question: "What group of people was taken to America and sold as slaves?",
    options: ["People from Asia", "People from Africa", "People from Europe", "People from South America"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 61,
    question: "Why did the colonists fight the British?",
    options: ["Because of high taxes without representation", "Because the British wanted them to speak English", "Because the British were taking their land", "Because of religious differences"],
    correctAnswer: 0,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 62,
    question: "Who wrote the Declaration of Independence?",
    options: ["George Washington", "Benjamin Franklin", "Thomas Jefferson", "John Adams"],
    correctAnswer: 2,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 63,
    question: "When was the Declaration of Independence adopted?",
    options: ["July 4, 1775", "July 4, 1776", "July 4, 1777", "July 4, 1789"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 64,
    question: "There were 13 original states. Name three.",
    options: ["New York, California, Texas", "Maryland, Virginia, North Carolina", "Florida, Georgia, Alabama", "Pennsylvania, Ohio, Michigan"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 65,
    question: "What happened at the Constitutional Convention?",
    options: ["The Declaration of Independence was written", "The Constitution was written", "The Bill of Rights was added", "The Revolution ended"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 66,
    question: "When was the Constitution written?",
    options: ["1776", "1787", "1789", "1791"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 67,
    question: "The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.",
    options: ["George Washington", "(James) Madison", "Thomas Jefferson", "Benjamin Franklin"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 68,
    question: "What is one thing Benjamin Franklin is famous for?",
    options: ["First President of the United States", "U.S. diplomat", "Wrote the Declaration of Independence", "Commander of the Continental Army"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 69,
    question: "Who is the 'Father of Our Country'?",
    options: ["Thomas Jefferson", "Benjamin Franklin", "George Washington", "John Adams"],
    correctAnswer: 2,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 70,
    question: "Who was the first President?",
    options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },

  // AMERICAN HISTORY - 1800s
  {
    id: 71,
    question: "What territory did the United States buy from France in 1803?",
    options: ["The Northwest Territory", "The Louisiana Territory", "The Gadsden Purchase", "The Mexican Cession"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "1800s"
  },
  {
    id: 72,
    question: "Name one war fought by the United States in the 1800s.",
    options: ["World War I", "World War II", "War of 1812", "Revolutionary War"],
    correctAnswer: 2,
    topic: "American History",
    subtopic: "1800s"
  },
  {
    id: 73,
    question: "What did the Emancipation Proclamation do?",
    options: ["Ended the Civil War", "Freed the slaves", "Gave women the right to vote", "Established the income tax"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "1800s"
  },
  {
    id: 74,
    question: "What did Susan B. Anthony do?",
    options: ["Fought for civil rights", "Fought for women's rights", "Wrote the Constitution", "Was the first female President"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "1800s"
  },
  {
    id: 75,
    question: "Name one problem that led to the Civil War.",
    options: ["Taxation without representation", "Slavery", "British occupation", "Territorial expansion"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "1800s"
  },
  {
    id: 76,
    question: "What was one important thing that Abraham Lincoln did?",
    options: ["Wrote the Constitution", "Freed the slaves (Emancipation Proclamation)", "Discovered America", "Led the Revolutionary War"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "1800s"
  },
  {
    id: 77,
    question: "What did the Civil War do?",
    options: ["Established the Constitution", "Ended slavery", "Won independence from Britain", "Expanded the country westward"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "1800s"
  },

  // AMERICAN HISTORY - Recent American History and Other Important Historical Information
  {
    id: 78,
    question: "What did Martin Luther King, Jr. do?",
    options: ["Fought for civil rights", "Was the first African American President", "Wrote the Declaration of Independence", "Led the Revolutionary War"],
    correctAnswer: 0,
    topic: "American History",
    subtopic: "Recent American History"
  },
  {
    id: 79,
    question: "What major event happened on September 11, 2001, in the United States?",
    options: ["The Civil War began", "Terrorists attacked the United States", "The first moon landing", "World War II ended"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Recent American History"
  },
  {
    id: 80,
    question: "Name one American Indian tribe in the United States.",
    options: ["Cherokee", "Mexican", "European", "African"],
    correctAnswer: 0,
    topic: "American History",
    subtopic: "Recent American History"
  },

  // INTEGRATED CIVICS - Geography
  {
    id: 81,
    question: "Name one of the two longest rivers in the United States.",
    options: ["Colorado River", "Missouri River (or Mississippi River)", "Rio Grande", "Hudson River"],
    correctAnswer: 1,
    topic: "Integrated Civics",
    subtopic: "Geography"
  },
  {
    id: 82,
    question: "What ocean is on the West Coast of the United States?",
    options: ["Atlantic Ocean", "Pacific Ocean", "Arctic Ocean", "Indian Ocean"],
    correctAnswer: 1,
    topic: "Integrated Civics",
    subtopic: "Geography"
  },
  {
    id: 83,
    question: "What ocean is on the East Coast of the United States?",
    options: ["Atlantic Ocean", "Pacific Ocean", "Arctic Ocean", "Indian Ocean"],
    correctAnswer: 0,
    topic: "Integrated Civics",
    subtopic: "Geography"
  },
  {
    id: 84,
    question: "Name one U.S. territory.",
    options: ["California", "Puerto Rico", "Hawaii", "Alaska"],
    correctAnswer: 1,
    topic: "Integrated Civics",
    subtopic: "Geography"
  },
  {
    id: 85,
    question: "Name the state that borders Canada.",
    options: ["California", "New York", "Texas", "Florida"],
    correctAnswer: 1,
    topic: "Integrated Civics",
    subtopic: "Geography"
  },
  {
    id: 86,
    question: "Name the state that borders Mexico.",
    options: ["New York", "California", "Washington", "Montana"],
    correctAnswer: 1,
    topic: "Integrated Civics",
    subtopic: "Geography"
  },
  {
    id: 87,
    question: "What is the capital of the United States?",
    options: ["New York City", "Washington, D.C.", "Philadelphia", "Boston"],
    correctAnswer: 1,
    topic: "Integrated Civics",
    subtopic: "Geography"
  },
  {
    id: 88,
    question: "Where is the Statue of Liberty?",
    options: ["Washington, D.C.", "New York (Harbor)", "California", "Pennsylvania"],
    correctAnswer: 1,
    topic: "Integrated Civics",
    subtopic: "Geography"
  },

  // INTEGRATED CIVICS - Symbols
  {
    id: 89,
    question: "Why does the flag have 13 stripes?",
    options: ["For the original 13 colonies", "For the 13 Founding Fathers", "For 13 original wars", "For 13 original laws"],
    correctAnswer: 0,
    topic: "Integrated Civics",
    subtopic: "Symbols"
  },
  {
    id: 90,
    question: "Why does the flag have 50 stars?",
    options: ["For the 50 Founding Fathers", "For the 50 years of independence", "For the 50 states", "For the 50 original cities"],
    correctAnswer: 2,
    topic: "Integrated Civics",
    subtopic: "Symbols"
  },
  {
    id: 91,
    question: "What is the name of the national anthem?",
    options: ["America the Beautiful", "The Star-Spangled Banner", "God Bless America", "My Country 'Tis of Thee"],
    correctAnswer: 1,
    topic: "Integrated Civics",
    subtopic: "Symbols"
  },

  // INTEGRATED CIVICS - Holidays
  {
    id: 92,
    question: "When do we celebrate Independence Day?",
    options: ["July 4", "January 1", "November 11", "December 25"],
    correctAnswer: 0,
    topic: "Integrated Civics",
    subtopic: "Holidays"
  },
  {
    id: 93,
    question: "Name two national U.S. holidays.",
    options: ["Valentine's Day and Mother's Day", "Thanksgiving and Independence Day", "Halloween and Easter", "Earth Day and Labor Day"],
    correctAnswer: 1,
    topic: "Integrated Civics",
    subtopic: "Holidays"
  },

  // Additional questions to reach 128 total
  {
    id: 94,
    question: "What is an amendment?",
    options: ["An addition to the Constitution", "A law passed by Congress", "A presidential decree", "A Supreme Court ruling"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 95,
    question: "What are the first three words of the Constitution?",
    options: ["We the People", "In God We Trust", "The United States", "Four Score and"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 96,
    question: "What do we call the first ten amendments to the Constitution?",
    options: ["The Bill of Rights", "The First Ten", "The Freedom Amendments", "The Liberty Amendments"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 97,
    question: "What is one right or freedom from the First Amendment?",
    options: ["Speech", "Bear arms", "Vote", "Trial by jury"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 98,
    question: "What is freedom of religion?",
    options: ["You can practice any religion or none", "You must be Christian", "You cannot practice religion", "The state chooses your religion"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 99,
    question: "What is the 'rule of law'?",
    options: ["Everyone must follow the law", "Only leaders follow the law", "Laws are suggestions", "The President creates all laws"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 100,
    question: "How many U.S. Senators are there?",
    options: ["50", "100", "435", "538"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 101,
    question: "How many members are in the House of Representatives?",
    options: ["100", "200", "435", "538"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 102,
    question: "Who signs bills to become laws?",
    options: ["The Vice President", "The President", "The Speaker", "The Chief Justice"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 103,
    question: "What are the two parts of the U.S. Congress?",
    options: ["President and Cabinet", "Senate and House of Representatives", "Supreme Court and Senate", "House and Senate"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 104,
    question: "What does the Constitution do?",
    options: ["Defines the government", "Protects basic rights", "Sets up the government", "All of the above"],
    correctAnswer: 3,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 105,
    question: "The idea of self-government is in the first three words of the Constitution. What are these words?",
    options: ["We the People", "The United States", "In God We Trust", "Liberty and Justice"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 106,
    question: "What did the Declaration of Independence do?",
    options: ["Declared independence from Great Britain", "Created the Constitution", "Established the government", "Ended slavery"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 107,
    question: "What are two rights in the Declaration of Independence?",
    options: ["Life and liberty", "Liberty and pursuit of happiness", "Vote and free speech", "Trial and jury"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 108,
    question: "What is the economic system in the United States?",
    options: ["Capitalist economy", "Socialist economy", "Communist economy", "Traditional economy"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Principles of American Democracy"
  },
  {
    id: 109,
    question: "Who is in charge of the executive branch?",
    options: ["The President", "The Vice President", "The Speaker", "The Chief Justice"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 110,
    question: "What stops one branch of government from becoming too powerful?",
    options: ["Checks and balances", "The military", "The police", "The people"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 111,
    question: "Who makes federal laws?",
    options: ["Congress", "The President", "The Supreme Court", "The states"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 112,
    question: "We elect a U.S. Senator for how many years?",
    options: ["2 years", "4 years", "6 years", "8 years"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 113,
    question: "We elect a U.S. Representative for how many years?",
    options: ["2 years", "4 years", "6 years", "8 years"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 114,
    question: "We elect a President for how many years?",
    options: ["4 years", "6 years", "8 years", "Life"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 115,
    question: "Who is the Commander in Chief of the military?",
    options: ["The President", "The Secretary of Defense", "The Vice President", "The Joint Chiefs"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 116,
    question: "Who vetoes bills?",
    options: ["The President", "Congress", "The Supreme Court", "The people"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 117,
    question: "What does the judicial branch do?",
    options: ["Interprets laws", "Makes laws", "Enforces laws", "Writes laws"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 118,
    question: "What is the highest court in the United States?",
    options: ["The Supreme Court", "The Federal Court", "The District Court", "The Appeals Court"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 119,
    question: "How many justices are on the Supreme Court?",
    options: ["7", "8", "9", "10"],
    correctAnswer: 2,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 120,
    question: "What are the two major political parties in the United States?",
    options: ["Democratic and Republican", "Libertarian and Green", "Independent and Reform", "Conservative and Liberal"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "System of Government"
  },
  {
    id: 121,
    question: "What is one responsibility that is only for United States citizens?",
    options: ["Serve on a jury", "Pay taxes", "Obey laws", "Work"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 122,
    question: "What is one right only for United States citizens?",
    options: ["Vote in a federal election", "Freedom of speech", "Freedom of religion", "Right to bear arms"],
    correctAnswer: 0,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 123,
    question: "How old do citizens have to be to vote for President?",
    options: ["16 years old", "18 years old", "21 years old", "25 years old"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 124,
    question: "When is the last day you can send in federal income tax forms?",
    options: ["January 1", "April 15", "July 4", "November 5"],
    correctAnswer: 1,
    topic: "American Government",
    subtopic: "Rights and Responsibilities"
  },
  {
    id: 125,
    question: "Who wrote the Declaration of Independence?",
    options: ["Thomas Jefferson", "George Washington", "Benjamin Franklin", "John Adams"],
    correctAnswer: 0,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 126,
    question: "When was the Declaration of Independence adopted?",
    options: ["July 4, 1775", "July 4, 1776", "July 4, 1777", "July 4, 1789"],
    correctAnswer: 1,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 127,
    question: "Who was the first President?",
    options: ["George Washington", "John Adams", "Thomas Jefferson", "Benjamin Franklin"],
    correctAnswer: 0,
    topic: "American History",
    subtopic: "Colonial Period and Independence"
  },
  {
    id: 128,
    question: "What did the Emancipation Proclamation do?",
    options: ["Freed the slaves", "Ended the Civil War", "Gave women the right to vote", "Created the Constitution"],
    correctAnswer: 0,
    topic: "American History",
    subtopic: "1800s"
  }
];

// Get random questions for the quiz
export function getRandomQuestions(count: number = 20): Question[] {
  const shuffled = [...citizenshipQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
