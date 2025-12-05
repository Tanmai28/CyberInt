import React, { useState } from 'react';



export default function WrittenTestPage() {

  const [selectedAnswer, setSelectedAnswer] = useState('');

  const [showFeedback, setShowFeedback] = useState(false);

  const [testStarted, setTestStarted] = useState(false); // New state variable





  const handleSubmitAnswer = () => {

    if (selectedAnswer) {

      setShowFeedback(true);

    }

  };





  const handleStartTest = () => { // New function to start the test

    setTestStarted(true);

  };





  return (

    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-slate-900 min-h-screen">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-cyan-400 mb-4">Written Test Domain</h1>

        <p className="text-slate-300 mb-12">

          Answer multiple-choice and short-answer questions to test your cybersecurity fundamentals

          before moving to the interview rounds.

        </p>





        {!testStarted ? (

          <div className="text-center">

            <button

              onClick={handleStartTest}

              className="px-8 py-3 bg-cyan-500 text-slate-950 rounded-lg hover:bg-cyan-400 transition-colors"

            >

              Start Test

            </button>

          </div>

        ) : (

          <div className="bg-slate-800 border border-cyan-500/20 rounded-lg p-6 sm:p-8">

            <div className="mb-6">

              <div className="text-cyan-400 mb-4">Sample Question:</div>

              <p className="text-slate-200 mb-6">

                Which of the following is the primary purpose of a firewall in network security?

              </p>





              <div className="space-y-3">

                {[

                  'To encrypt all network traffic',

                  'To filter incoming and outgoing network traffic based on security rules',

                  'To detect malware on connected devices',

                  'To store security logs and audit trails',

                ].map((option, index) => (

                  <label

                    key={index}

                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-700 cursor-pointer transition-colors"

                  >

                    <input

                      type="radio"

                      name="question"

                      value={option}

                      checked={selectedAnswer === option}

                      onChange={(e) => setSelectedAnswer(e.target.value)}

                      className="mt-1 accent-cyan-500"

                    />

                    <span className="text-slate-300">{option}</span>

                  </label>

                ))}

              </div>

            </div>





            <button

              onClick={handleSubmitAnswer}

              className="px-6 py-2 bg-cyan-500 text-slate-950 rounded-lg hover:bg-cyan-400 transition-colors"

            >

              Submit Answer

            </button>





            {showFeedback && (

              <div className="mt-6 p-4 bg-slate-700 border border-cyan-500/30 rounded-lg">

                <p className="text-slate-300">

                  Your score and feedback will be shown here. Great job attempting the question!

                </p>

              </div>

            )}

          </div>

        )}

      </div>

    </section>

  );
}