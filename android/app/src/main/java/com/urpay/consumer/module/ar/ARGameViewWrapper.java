package com.urpay.consumer.module.ar;


import androidx.annotation.Nullable;
import androidx.fragment.app.FragmentManager;

import android.graphics.Rect;
import android.util.Log;
import android.widget.FrameLayout;

import com.urpay.consumer.MainActivity;

import androidx.fragment.app.FragmentTransaction;

import com.facebook.react.uimanager.ThemedReactContext;

public class ARGameViewWrapper extends FrameLayout {

    private ARGameFragment ARGameView;

    public ARGameViewWrapper(ThemedReactContext context) {
        super(context);
        try {
            FragmentManager fragmentManager = MainActivity.mFragmentManager;
            FragmentTransaction ft = fragmentManager.beginTransaction();
            ARGameView = new ARGameFragment();

            // Ensure the FrameLayout has an ID
            if (getId() == NO_ID) {
                setId(generateViewId());
            }

            // Attach the ARGameView fragment to this FrameLayout
            fragmentManager
                    .beginTransaction()
                    .add(ARGameView, "My_TAG")
                    .commit();

            fragmentManager.executePendingTransactions();
            addView(ARGameView.getView(), LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT);
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

    public ARGameFragment getARGameView() {
        return this.ARGameView;
    }


    @Override
    protected void onDetachedFromWindow() {
        try {

            FragmentManager fragmentManager = MainActivity.mFragmentManager;
            FragmentTransaction ft = fragmentManager.beginTransaction();
            ft.remove(ARGameView);
            ft.commitNow();
            super.onDetachedFromWindow();
        } catch (Exception ex) {
            ex.printStackTrace();
        }
    }

}
