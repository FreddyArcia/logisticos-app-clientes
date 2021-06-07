// const DevAppOld = () => {

//   return (
//       <TopRoundedView
//           bottomFadeOut
//       >
//           <ScrollView showsVerticalScrollIndicator={false}>

//               <PaddingView></PaddingView>
//               <PaddingView></PaddingView>
//               <PaddingView></PaddingView>
//               <PaddingView></PaddingView>
//               <PaddingView>
//                   <RouteList
//                       items={[
//                           {
//                               id: '1',
//                               order: 1,
//                               code: '1233523',
//                               name: 'Nombre del cliente',
//                               address: 'Calle ciega #171 - Mi casa',
//                               risk: 'Calle rota'
//                             },
//                             {
//                               id: '2',
//                               order: 2,
//                               code: '1233576',
//                               name: 'Nombre del cliente',
//                               address: 'Calle ciega #171 - Mi casa',
//                               risk: 'Calle rota'
//                             },
//                             {
//                               id: '3',
//                               order: 3,
//                               code: '1233575',
//                               name: 'Nombre del cliente',
//                               address: 'Calle ciega #171 - Mi casa',
//                               risk: 'Calle rota'
//                             }
//                       ]}
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <IssueCategoryList
//                       items={[
//                           {
//                               id: '1',
//                               title: 'categoría 1',
//                               description: 'texto corto para describir algo',
//                           },
//                           {
//                               id: '2',
//                               title: 'categoría 2',
//                               description: 'texto corto para describir algo',
//                           },
//                           {
//                               id: '3',
//                               title: 'categoría 3',
//                               description: 'texto corto para describir algo',
//                           },
//                           {
//                               id: '4',
//                               title: 'categoría 4',
//                               description: 'texto corto para describir algo',
//                           },
//                       ]}            
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <IssueCategoryListItem 
//                       id="1"
//                       title="nombre de categoría"
//                       description="texto corto para describir algo"
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <FeatureList 
//                       items={[
//                           {
//                               id: '1',
//                               title: 'faro izquierdo',
//                               description: 'texto corto para describir algo',
//                               isChecked: true
//                           },
//                           {
//                               id: '2',
//                               title: 'llantas',
//                               description: 'texto corto para describir algo',
//                               isChecked: true
//                           },
//                           {
//                               id: '3',
//                               title: 'faro derecho',
//                               description: 'texto corto para describir algo',
//                               isChecked: false
//                           },{
//                               id: '4',
//                               title: 'faro izquierdo',
//                               description: 'texto corto para describir algo',
//                               isChecked: true
//                           },
//                           {
//                               id: '5',
//                               title: 'llantas',
//                               description: 'texto corto para describir algo',
//                               isChecked: true
//                           },
//                           {
//                               id: '6',
//                               title: 'motor',
//                               description: 'texto corto para describir algo',
//                               isChecked: false
//                           }
//                       ]}
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <FeatureListItem 
//                       id="1"
//                       title="faro izquierdo"
//                       description="texto corto para describir algo"
//                       isActive={true}
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <LabeledInput
//                       label="número de identificación"
//                       height={40}
//                       width={120}
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <LabeledInput
//                       label="contraseña"
//                       height={40}
//                       width={120}
//                   />
//               </PaddingView>
//               <PaddingView

//               >
//                   <Icon 
//                       icon="change-position"
//                       height={25}
//                       width={25}
//                   />
//                   <Icon 
//                       icon="eye"
//                       height={25}
//                       width={25}
//                   />
//                   <Icon 
//                       icon="chat"
//                       height={30}
//                       width={30}
//                   />
//                   <Icon 
//                       icon="chat-active"
//                       height={30}
//                       width={30}
//                   />
//               </PaddingView>
//               <PaddingView

//               >
//                   <Icon 
//                       icon="ellipsis"
//                       height={25}
//                       width={20}
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Sheet 
//                       columns={[
//                           {
//                               key: 'name',
//                               display: 'Nombre'
//                           },
//                           {
//                               key: 'quantity',
//                               display: 'Cantidad'
//                           }
//                       ]}
//                       items={[
//                           {
//                               id: 1,
//                               name: 'arepa',
//                               quantity: 10
//                           },
//                           {
//                               id: 2,
//                               name: 'atún',
//                               quantity: 8
//                           },
//                           {
//                               id: 3,
//                               name: 'malta',
//                               quantity: 11
//                           }
//                       ]}
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Sheet 
//                       columns={[
//                           {
//                               key: 'name',
//                               display: 'Nombre'
//                           },
//                           {
//                               key: 'quantity',
//                               display: 'Cantidad'
//                           }
//                       ]}
//                       items={[
//                           {
//                               id: 1,
//                               name: 'arepa',
//                               quantity: 10
//                           },
//                           {
//                               id: 2,
//                               name: 'atún',
//                               quantity: 8
//                           },
//                           {
//                               id: 3,
//                               name: 'malta',
//                               quantity: 11
//                           },
//                           {
//                               id: 4,
//                               name: 'arepa',
//                               quantity: 10
//                           },
//                           {
//                               id: 5,
//                               name: 'atún',
//                               quantity: 8
//                           },
//                           {
//                               id: 6,
//                               name: 'malta',
//                               quantity: 11
//                           },{
//                               id: 7,
//                               name: 'arepa',
//                               quantity: 10
//                           },
//                           {
//                               id: 8,
//                               name: 'atún',
//                               quantity: 8
//                           },
//                           {
//                               id: 9,
//                               name: 'malta de la buena papá',
//                               quantity: 11
//                           },
//                           {
//                               id: 10,
//                               name: 'arepa',
//                               quantity: 10
//                           },
//                           {
//                               id: 11,
//                               name: 'atún',
//                               quantity: 8
//                           },
//                           {
//                               id: 12,
//                               name: 'malta',
//                               quantity: 11
//                           }
//                       ]}
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Text
//                       style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center'}}
//                   >
//                       BLACK
//                   </Text>
//               </PaddingView>
//               <PaddingView>
//                   <FontView>
//                       <AllTextType black left />
//                   </FontView>
//                   <FontView>
//                       <AllTextType black center />
//                   </FontView>
//                   <FontView>
//                       <AllTextType black right />
//                   </FontView>
//               </PaddingView>
//               <PaddingView>
//                   <Text
//                       style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center'}}
//                   >
//                       BOLD
//                   </Text>
//               </PaddingView>
//               <PaddingView>
//                   <FontView>
//                       <AllTextType bold left />
//                   </FontView>
//                   <FontView>
//                       <AllTextType bold center />
//                   </FontView>
//                   <FontView>
//                       <AllTextType bold right />
//                   </FontView>
//               </PaddingView>
//               <PaddingView>
//                   <Text
//                       style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center'}}
//                   >
//                       MEDIUM
//                   </Text>
//               </PaddingView>
//               <PaddingView>
//                   <FontView>
//                       <AllTextType medium left />
//                   </FontView>
//                   <FontView>
//                       <AllTextType medium center />
//                   </FontView>
//                   <FontView>
//                       <AllTextType medium right />
//                   </FontView>
//               </PaddingView>
//               <PaddingView>
//                   <Text
//                       style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center'}}
//                   >
//                       REGULAR
//                   </Text>
//               </PaddingView>
//               <PaddingView>
//                   <FontView>
//                       <AllTextType regular left />
//                   </FontView>
//                   <FontView>
//                       <AllTextType regular center />
//                   </FontView>
//                   <FontView>
//                       <AllTextType regular right />
//                   </FontView>
//               </PaddingView>
//               <PaddingView>
//                   <Image
//                       source={require('_assets/iconWait.png')}
//                       size={120}
//                       aspectRatio={388/537}
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Button 
//                       primary
//                       text="ingresar"
//                       fontSize={16}
//                       height={40}
//                       width={110}
//                       fontColor="#f0f1f2"
//                   />
//                   <Button 
//                       primary
//                       fontSize={16}
//                       height={40}
//                       width={180}
//                       text="inspeccionar"
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Button 
//                       primary
//                       fontSize={16}
//                       height={40}
//                       width={110}
//                       text="ver ruta"
//                   />
//                   <Button 
//                       secondary
//                       fontSize={19}
//                       height={40}
//                       width={180}
//                       text="salir"
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Button 
//                       secondary
//                       fontSize={19}
//                       height={40}
//                       width={180}
//                       text="iniciar ruta"
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Button 
//                       secondary
//                       fontSize={19}
//                       height={40}
//                       width={180}
//                       text="validar"
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Button 
//                       secondary
//                       fontSize={19}
//                       height={40}
//                       width={180}
//                       text="enviar"
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Button 
//                       primary
//                       fontSize={16}
//                       height={40}
//                       width={110}
//                       fontColor="#f0f1f2"
//                       text="ir"
//                   />
//                   <Button 
//                       secondary
//                       fontSize={16}
//                       height={40}
//                       width={110}
//                       fontColor="#f0f1f2"
//                       text="entregado"
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Logo
//                       size={150}
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <Switch />
//               </PaddingView>
//               <PaddingView>
//                   <StaticCheckbox isActive={true} />
//                   <StaticCheckbox isActive={false} />
//               </PaddingView>
//               <PaddingView>
//                   <CircleButton icon="left" />
//                   <CircleButton icon="right" />
//                   <CircleButton icon="up" />
//                   <CircleButton icon="plus" />
//                   <CircleButton icon="close" />
//               </PaddingView>
//               <PaddingView>
//                   <HeaderButton 
//                       type="add" 
//                       text="novedad"
//                   />
//                   <HeaderButton 
//                       type="close" 
//                       text="novedad"
//                   />
//               </PaddingView>
//               <PaddingView>
//                   <CircleNumber number="01" />
//                   <CircleNumber number="02" />
//                   <CircleNumber number="03" />
//                   <CircleNumber number="04" />
//               </PaddingView>
//               <PaddingView>
//                   <CircleNumber number="01" />
//                   <CircleNumber number="02" />
//                   <CircleNumber number="03" />
//                   <CircleNumber number="04" />
//               </PaddingView>
//               <PaddingView>
//                   <CircleNumber number="01" />
//                   <CircleNumber number="02" />
//                   <CircleNumber number="03" />
//                   <CircleNumber number="04" />
//               </PaddingView>

//           </ScrollView>
//       </TopRoundedView>
//   );
// };



// //export default App;


// const CustomSafeAreaView = (props) => {
//   return (
//       <SafeAreaView style={[props.style, { paddingTop: StatusBar.currentHeight }]}> 
//           { props.children } 
//       </SafeAreaView>
//   )
// };


// const PaddingView = (props) => <View style={{ backgroundColor: props.backgroundColor || 'transparent', paddingVertical: 20, paddingHorizontal: 15, flexDirection: 'row', justifyContent: 'space-evenly'}}>{props.children}</View>


// const FontView = (props) => <View style={{
//   paddingVertical: 20, 
//   paddingHorizontal: 15, 
//   flexDirection: 'column', 
//   justifyContent: 'space-evenly'
// }}>{props.children}</View>

// const AllTextType = (props) => (
//   <>
//       <Heading size={1} {...props}>Heading 1</Heading>
//       <Heading size={2} {...props}>Heading 2</Heading>
//       <Heading size={3} {...props}>Heading 3</Heading>                  
//       <Paragraph {...props}>Paragraph</Paragraph>
//       <Small size={1} {...props}>Small 1</Small>
//       <Small size={2} {...props}>Small 2</Small>
//       <Small size={3} {...props}>Small 3</Small>
//   </>    
// );