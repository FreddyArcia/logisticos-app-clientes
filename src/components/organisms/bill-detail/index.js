import React from 'react';
import { View, Text } from 'react-native';
import { VerticalSeparator } from '_atoms';
import { customRound, currencyFormat, getProductsSubtotals } from '_utils';

const BillDetail = (props) => {
    const { productsSubtotal, productsDeliveryCost, productTotalDiscount } = getProductsSubtotals(props.coupon, props.products, props.deliveryCost);
    const totalTax = customRound((((productsSubtotal + productsDeliveryCost) * props.tax) / 100));
    const total = productsSubtotal + productsDeliveryCost + totalTax;

    let discountLine = null;

    if(productTotalDiscount && productTotalDiscount > 0 ) {
        discountLine = (
            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between'}}>
               <Text>
                   Descuento de cupón
               </Text>
               <Text>
                   {currencyFormat(productTotalDiscount)}
               </Text>
            </View> 
        );
    }
    
    return (
        <View>
            <Text style={{fontSize: 20, marginBottom:10}}>Detalle cuenta</Text>
            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between'}}>
               <Text>
                   Valor pedido
               </Text>
               <Text>
                   {currencyFormat(productsSubtotal)} 
               </Text>
            </View> 
            {
               totalTax > 0 && 
               <View style={{marginBottom:5, flexDirection:'row', justifyContent:'space-between'}}>
                    <Text>
                        Impuestos
                    </Text>
                    <Text>
                        {currencyFormat(totalTax)}
                    </Text>
                </View>
            }
            <View style={{ marginBottom:5, flexDirection:'row', justifyContent:'space-between'}}>
               <Text>
                    Domicilio
               </Text>
               <Text>
                   {currencyFormat(productsDeliveryCost)}
               </Text>
            </View>
            {discountLine}
            <VerticalSeparator style={{marginTop:5}}/>
            <View style={{flexDirection:'row', justifyContent:'space-between', marginTop:10, marginBottom:10}}>
               <Text style={{fontWeight:'bold', fontSize:18}}>
                   Total a Pagar
               </Text>
               <Text>
                   {currencyFormat(total)}
               </Text>
            </View>
        </View>
    );
}

export default BillDetail;

