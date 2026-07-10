const SuccessToast = ({ title }) => {
    return (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded-2xl px-5 py-3.5 shadow-xl backdrop-blur-xl animate-bounce">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Task &quot;{title}&quot; assigned successfully!
        </div>
    )
}

export default SuccessToast
