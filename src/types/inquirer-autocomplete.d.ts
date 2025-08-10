// inquirer-autocomplete.d.ts
import 'inquirer';

declare module 'inquirer' {
    interface QuestionMap {
        autocomplete?: boolean;
    }

    interface Question {
        /**
         * For autocomplete prompt
         */
        type: 'autocomplete',
        source?: (answersSoFar: any, input: string) => PromiseLike<Array<{ name: string; value: any }>> | Array<{ name: string; value: any }>;
    }
}
