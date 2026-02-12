"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/shared/Card";
import { Badge } from "@/components/shared/Badge";
import { TrendingDown, TrendingUp, Clock } from "lucide-react";

export function ExampleSimulation() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge variant="teal" size="md" className="mb-4">
            Example
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            What a Simulation Looks Like
          </h2>
          <p className="text-neutral text-lg max-w-xl mx-auto">
            &ldquo;I spend 4 hours daily on social media&rdquo;
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Path A */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-l-[3px] border-l-path-a h-full">
              <div className="flex items-center gap-2 mb-4">
                <TrendingDown size={18} className="text-path-a" />
                <span className="font-semibold text-path-a text-sm uppercase tracking-wider">
                  Path A &mdash; Stay the Course
                </span>
              </div>
              <h3 className="text-white font-semibold mb-3">
                Continue 4 hrs/day of Social Media
              </h3>

              <div className="space-y-4">
                <TimePoint
                  time="6 Months"
                  text="Attention span measurably shorter. Difficulty focusing on tasks >20 min. Sleep quality declining due to late-night scrolling."
                  score={-25}
                />
                <TimePoint
                  time="2 Years"
                  text="~2,920 hours consumed. Lost equivalent of learning a new language or building a side project. Increased comparison anxiety."
                  score={-48}
                />
                <TimePoint
                  time="5 Years"
                  text="~7,300 hours gone. Career advancement slowed. Relationships impacted by reduced present-moment engagement."
                  score={-65}
                />
              </div>
            </Card>
          </motion.div>

          {/* Path B */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-l-[3px] border-l-path-b h-full">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={18} className="text-path-b" />
                <span className="font-semibold text-path-b text-sm uppercase tracking-wider">
                  Path B &mdash; Make the Change
                </span>
              </div>
              <h3 className="text-white font-semibold mb-3">
                Reduce to 30 min/day, Redirect Time
              </h3>

              <div className="space-y-4">
                <TimePoint
                  time="6 Months"
                  text="~525 hours reclaimed. Noticeable improvement in focus and sleep. Started a new skill or side project with freed time."
                  score={35}
                />
                <TimePoint
                  time="2 Years"
                  text="Deep skill developed in redirected area. Stronger in-person relationships. Reduced anxiety and improved self-image."
                  score={58}
                />
                <TimePoint
                  time="5 Years"
                  text="Compounding returns: career advancement, deeper expertise, stronger social connections. Estimated $15-50K additional earning potential."
                  score={78}
                />
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TimePoint({
  time,
  text,
  score,
}: {
  time: string;
  text: string;
  score: number;
}) {
  const isPositive = score > 0;

  return (
    <div className="flex gap-3">
      <div className="flex-shrink-0 flex flex-col items-center">
        <div
          className={`w-2.5 h-2.5 rounded-full mt-1.5 ${
            isPositive ? "bg-teal-400" : "bg-path-a"
          }`}
        />
        <div className="w-px flex-1 bg-navy-700 mt-1" />
      </div>
      <div className="pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Clock size={12} className="text-navy-500" />
          <span className="text-xs font-mono text-navy-500">{time}</span>
          <span
            className={`text-xs font-mono ${
              isPositive ? "text-teal-400" : "text-path-a"
            }`}
          >
            {isPositive ? "+" : ""}
            {score}
          </span>
        </div>
        <p className="text-sm text-neutral leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
