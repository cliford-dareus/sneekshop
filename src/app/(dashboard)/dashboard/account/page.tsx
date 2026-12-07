import React from "react";

const page = () => {
  return (
    <div className="text-slate-900">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold">Account Settings</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage your profile and storefront preferences.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-10 border border-slate-200/80 text-center text-slate-500 text-sm">
        Profile settings and notification preferences will appear here.
      </div>
    </div>
  );
};

export default page;
