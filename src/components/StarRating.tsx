export function StarRating({rating} : { rating: number }) {
    if(rating === 5) {
        return (
            <div className="flex gap-1 text-emerald-500">
                {[1, 2, 3, 4, 5].map((star) => (
                    <StarFilled key={star} />
                ))}
            </div>
        );
    } else if (rating >= 4.5) {
        return (
            <div className="flex gap-1 text-emerald-500">
                {[1, 2, 3, 4].map((star) => (
                    <StarFilled key={star} />
                ))}
                <StarHalfFilled key="half" />
            </div>
        );
    } else if (rating >= 4) {
        return (
            <div className="flex gap-1 text-emerald-500">
                {[1, 2, 3, 4].map((star) => (
                    <StarFilled key={star} />
                ))}
                <StarEmpty key="empty" />
            </div>
        );
    } else if(rating >= 3.5) {
        return (
            <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3].map((star) => (
                    <StarFilled key={star} />
                ))}
                <StarHalfFilled key="half" />
                <StarEmpty key="empty" />
            </div>
        );
    }
    else if (rating >= 3) {
        return (
            <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3].map((star) => (
                    <StarFilled key={star} />
                ))}
                {[4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else if (rating >= 2.5) 
        return (
            <div className="flex gap-1 text-yellow-500">
                {[1, 2].map((star) => (
                    <StarFilled key={star} />
                ))}
                <StarHalfFilled key="half" />
                {[4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
     else if (rating >= 2) {
        return (
            <div className="flex gap-1 text-rose-500">
                {[1, 2].map((star) => (
                    <StarFilled key={star} />
                ))}
                {[3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else if (rating >= 1.5) {
        return (
            <div className="flex gap-1 text-rose-500">
                <StarFilled key={1} />
                <StarHalfFilled key="half" />
                {[3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else if (rating >= 1) {
        return (
            <div className="flex gap-1 text-rose-500">
                <StarFilled key={1} />
                {[2, 3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else if (rating >= 0.5) {
        return (
            <div className="flex gap-1 text-rose-500">
                <StarHalfFilled key="half" />
                {[2, 3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else {
        return (
            <div className="flex gap-1 text-slate-300">
                {[1, 2, 3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    }
}

function StarEmpty({ key }: { key: string | number }) {
    return (
        <svg key={key} className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
    )
}


function StarFilled({ key }: { key: string | number }) {
    return (
        <svg
            key={key}
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
    )
}

function StarHalfFilled({ key }: { key: string | number }) {
    return (
        <svg
            key={key}
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="halfFill">
                    <stop offset="50%" stopColor="currentColor" />
                    <stop offset="50%" stopColor="transparent" stopOpacity="1" />
                </linearGradient>
            </defs>

            <path
                fill="url(#halfFill)"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
        </svg>
    )
}