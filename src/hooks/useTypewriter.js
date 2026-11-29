import { useState, useEffect } from 'react';

const TYPE_SPEED = 120;    // ms per character while typing
const DELETE_SPEED = 60;   // ms per character while deleting
const HOLD_FULL = 2000;    // pause after the name is fully typed
const HOLD_EMPTY = 500;    // pause before typing again

const useTypewriter = (text) => {
    const [count, setCount] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        let delay;
        if (!deleting && count === text.length) delay = HOLD_FULL;
        else if (deleting && count === 0) delay = HOLD_EMPTY;
        else delay = deleting ? DELETE_SPEED : TYPE_SPEED;

        const timer = setTimeout(() => {
            if (!deleting && count === text.length) setDeleting(true);
            else if (deleting && count === 0) setDeleting(false);
            else setCount((c) => c + (deleting ? -1 : 1));
        }, delay);

        return () => clearTimeout(timer);
    }, [count, deleting, text]);

    return text.slice(0, count);
};

export default useTypewriter;
