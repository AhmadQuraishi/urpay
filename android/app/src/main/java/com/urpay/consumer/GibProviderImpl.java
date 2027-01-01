package com.urpay.consumer;

import com.group_ib.sdk.provider.GibProvider;
import com.urpay.consumer.BuildConfig;


public class GibProviderImpl extends GibProvider {
    public static final String PROVIDER_NAME = BuildConfig.APPLICATION_ID + ".gib";

    @Override
    protected String initProviderName() {
        return PROVIDER_NAME;
    }
}
