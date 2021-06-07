import React from 'react';
import {default as customRound} from '../custom-ceil/index';

const getProductsSubtotals = (coupons, products, initialDeliveryCost) => {
    let productsToApplyCouponSubtotals = {};
    let subtotal = 0;
    let deliveryCost = initialDeliveryCost;
    let totalDiscount = 0;


    products?.forEach(product => {
        const { productSubtotal } = getProductSubtotals(product);

        let coupon = coupons?.find(item => item.storesIds.includes(product.storeId));

        if(coupon && (coupon.storesIds.includes(product.storeId))) {
            if(productsToApplyCouponSubtotals[coupon.id]) {
                productsToApplyCouponSubtotals[coupon.id] += productSubtotal;
            } else {
                productsToApplyCouponSubtotals[coupon.id] = productSubtotal;
            }

        } else {
            subtotal += productSubtotal;
        }
    });

    for(let key in productsToApplyCouponSubtotals) {
        if(key) {
            const productsToApplyCouponSubtotal = customRound(productsToApplyCouponSubtotals[key]);
            const coupon = coupons?.find(item => item.id == key);

            if(coupon && productsToApplyCouponSubtotal > 0) {
                const type = coupon.couponTypeId;
        
                switch(type) {
                    case 1:
                        const percent = coupon.discount > 100 ? 100 : coupon.discount; 
                        totalDiscount += customRound((productsToApplyCouponSubtotal * percent) / 100);  
                        subtotal += (productsToApplyCouponSubtotal);
                        break;
                    case 2:
                        const amount = coupon.discount > productsToApplyCouponSubtotal ? productsToApplyCouponSubtotal : coupon.discount; 
                        totalDiscount += customRound(amount);
                        subtotal += (productsToApplyCouponSubtotal);
                        break;
                    default:
                        break;
                }
            }
        }
    }

    subtotal = customRound(subtotal);

    const productsMapped = products?.map(current => {
        return {
            productId: current?.id,
            hasFreeDelivery: current?.promotions?.some(prom => prom?.type == 3)
        }
    });
    
    const someHaveNotFreeDelivery = productsMapped?.some(item => !item.hasFreeDelivery);

    if(!someHaveNotFreeDelivery) {
        deliveryCost = 0;
    }

    return {
        productsSubtotal: subtotal,
        productsDeliveryCost: subtotal < 150000 ? customRound(deliveryCost) : 0,
        productTotalDiscount: customRound(totalDiscount)
    };
} 
const getProductSubtotals = (product) => {
    const quantity = product.quantity;
    const promotions = product.promotions;
    let productSubtotal =  product.price;
    
    promotions?.forEach(promotion => {
        const promotionType = promotion ? promotion.type : 0;
        let toDrop =  0;
    
        switch(promotionType) {
            case 1:
                const percent = promotion.amount > 100 ? 100 : promotion.amount; 
                toDrop += (product.price * (percent / 100));
                break;
            case 2:
                const amount = promotion.amount > price ? price : promotion.amount; 
                toDrop += amount;
                break;
            case 3:
                toDrop += 0;
                break;
            default:
                toDrop += 0;
                break;
        }

        productSubtotal -= toDrop;
    });
    productSubtotal = productSubtotal < 0 ? 0 : productSubtotal;
    return {
        productSubtotal: customRound(productSubtotal) * quantity
    }
} 

export default getProductsSubtotals;