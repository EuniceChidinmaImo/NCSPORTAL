import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { BASE_URL } from "../../config/settings";
import httpRequest from "../../utils/httpRequest";
import { objToParams } from "../../utils/func";

const initialState = {
    loading: false,
    error: null,
    feePayments: {},
    feePaymentParams: {
        page: 1,
        pageSize: 10,
        searchTerm: "",
        year: "",
        feeType: "",
        category: "",
        status: "",
    },
};

export const fetchFeePayments = createAsyncThunk(
    "feePayment/fetchFeePayments",
    async (arg, { getState }) => {
        const params = getState()?.feePayment?.feePaymentParams;
        const queryString = objToParams(params);
        return httpRequest(`${BASE_URL}/v2/FeePayment/history${queryString}`);
    }
);

const feePaymentSlice = createSlice({
    name: "feePayment",
    initialState,
    reducers: {
        setUpdateFeePaymentPagination: (state, { payload }) => {
            state.feePaymentParams.page = payload;
            state.feePayments = {};
        },
        setUpdateFeePaymentPageSize: (state, { payload }) => {
            state.feePaymentParams.pageSize = payload;
            state.feePayments = {};
        },
        setFeePaymentSearchTerm: (state, { payload }) => {
            state.feePaymentParams.searchTerm = payload;
            state.feePaymentParams.page = 1;
            state.feePayments = {};
        },
        setFeePaymentFilters: (state, { payload }) => {
            state.feePaymentParams = { ...state.feePaymentParams, ...payload, page: 1 };
            state.feePayments = {};
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchFeePayments.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchFeePayments.fulfilled, (state, { payload }) => {
            state.loading = false;
            state.feePayments = payload;
            state.error = null;
        });
        builder.addCase(fetchFeePayments.rejected, (state, { payload }) => {
            state.loading = false;
            state.error = payload?.error?.description || "Failed to fetch fee payments";
        });
    },
});

export const {
    setUpdateFeePaymentPagination,
    setUpdateFeePaymentPageSize,
    setFeePaymentSearchTerm,
    setFeePaymentFilters,
} = feePaymentSlice.actions;

export default feePaymentSlice.reducer;
