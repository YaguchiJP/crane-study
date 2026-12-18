const predictionV1Questions = [
  {
    "i": "prediction-v1-1",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "移動式クレーンの性能に関する記述として、適切なものは次のうちどれか。",
    "opts": [
      "定格総荷重からつり具の質量を差し引くと、機種のつり上げ荷重が得られる。",
      "強度で制限される範囲なら、ジブの長さが変わっても定格総荷重は変わらない。",
      "同じつり上げ荷重の機種なら、同じ作業半径における定格総荷重も等しい。",
      "同一機種でも、同じ作業半径でジブ長さが異なれば、定格総荷重が異なる場合がある。",
      "作業半径は、ジブ基部のジブフートピンの中心からつり荷の重心を通る鉛直線までの水平距離である。"
    ],
    "ans": 3,
    "feedback": [
      "差引きはその作業条件の積載可能な荷を求める計算である。機種のつり上げ荷重とは異なる。",
      "強度側の制限にもジブ長さが関係する。",
      "作業半径ごとの値は機種の構造や安定性によって異なる。",
      "同じ半径でもジブ長さに応じて強度や安定性の条件が変わる。",
      "基準は旋回中心である。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-2",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "移動式クレーンの種類及び構造に関する記述として、適切なものは次のうちどれか。",
    "opts": [
      "ラフテレーンクレーンには、狭い場所で取り回しやすいよう、前輪操向、四輪操向、かに操向などを切り換えられるものがある。",
      "クローラクレーンのクローラベルトは、接地面積を小さくし、接地圧を高くするために用いる。",
      "鉄道クレーンの走行装置は、一般に左右のクローラベルトで構成される。",
      "積載形トラッククレーンにおけるPTOは、走行用とは別に搭載されるクレーン専用原動機である。",
      "トラッククレーンでは、一般にクレーン操作と走行操作のために同一の運転席を共用する。"
    ],
    "ans": 0,
    "feedback": [
      "複数の操向方式は、作業場所での取り回しを改善する。",
      "クローラは一般に接地面積が広く、同じ鉛直荷重なら平均接地圧を小さくできる。",
      "鉄道クレーンは軌道上を車輪で走行する。",
      "PTOは原動機の動力を作業装置側へ取り出す機構である。",
      "一般的なトラッククレーンは走行用とクレーン操作用の運転席が別である。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-3",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "クローラクレーンに関する記述として、適切でないものは次のうちどれか。",
    "opts": [
      "走行フレームの前方には遊動輪が設けられている。",
      "左右のクローラベルトをそれぞれ油圧モータで駆動するものがある。",
      "クローラベルトには、ゴム製のものもある。",
      "左右の走行フレームの間隔を変えることができるものがある。",
      "平均接地圧は、全装備質量から燃料及び冷却水の質量を除いた質量に重力の加速度を乗じ、接地する総面積で除したものである。"
    ],
    "ans": 4,
    "feedback": [
      "後方には起動輪が配置される。",
      "左右を別々に駆動して走行する。",
      "鋳鋼製や鍛鋼製のものに限られない。",
      "クローラ中心距離を変えることができる。",
      "燃料及び冷却水を含む全装備質量を用いる。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-4",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "移動式クレーンの上部旋回体及び旋回装置に関する記述として、適切なものは次のうちどれか。",
    "opts": [
      "旋回装置を停止しているときは、ジブを起伏させることが構造上できない。",
      "旋回装置には、油圧モータの回転を減速し、ピニオンと旋回歯車のかみ合いを利用して上部旋回体を回転させるものがある。",
      "旋回ベアリングは上部旋回体の自重だけを支持し、作業時の転倒モーメントを受けない。",
      "旋回用ピニオンの主な役割は、巻上げ用ワイヤロープの進行方向を変えることである。",
      "カウンタウエイトの主な役割は、巻上げ用ワイヤロープの乱巻きを抑えることである。"
    ],
    "ans": 1,
    "feedback": [
      "旋回と起伏は異なる作動であり、旋回停止だけを理由に起伏不能にはならない。",
      "油圧モータ、減速機及び歯車を介して旋回動力を伝える方式がある。",
      "旋回ベアリングには軸方向荷重、半径方向荷重及びモーメントが作用し得る。",
      "ロープの方向を変えるのはシーブであり、ピニオンは旋回歯車にかみ合う。",
      "カウンタウエイトは機体の安定などに関わる。乱巻き対策はドラムやロープの案内等に関わる。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-5",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "移動式クレーンの巻上装置に関する記述として、適切でないものは次のうちどれか。",
    "opts": [
      "巻上げ減速機は、原動側の回転を減速して巻上げドラムに伝える。",
      "ドラムの溝は、ワイヤロープを所定の位置に案内して整列させる役割を持つ。",
      "ロープがドラムに多層巻きされる場合、ドラムの回転速度が同じなら、外側の層ほどロープの巻取り速度は小さくなる。",
      "巻上げブレーキには、巻上操作を停止したときにつり荷の落下を防ぎ、所定の位置に保持する役割がある。",
      "ドラムに巻き取られるロープが不規則に重なると、ロープの損傷の原因となることがある。"
    ],
    "ans": 2,
    "feedback": [
      "回転数を下げ、巻上げに必要なトルクを得る。",
      "溝付きドラムでは、溝が巻取時のロープの案内になる。",
      "外側の層ほど有効巻取り半径が大きい。同じ回転速度なら巻取り速度は大きくなる。",
      "ブレーキは巻上装置の停止と荷の保持を担う。",
      "乱巻きはロープを押しつぶしたり、摩耗させたりする。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-6",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "トラス（ラチス）構造のジブ及び伸縮ジブに関する記述として、適切でないものは次のうちどれか。",
    "opts": [
      "補助ジブを使用する場合は、主ジブ使用時とは異なる性能条件が適用される。",
      "トラス（ラチス）構造のジブの長さは、機種に応じて中間ジブの組合せを変更して変える。",
      "ラチス構造は、部材の配置によって必要な剛性を確保しながら軽量化を図る。",
      "箱形伸縮ジブでは、同じ全長なら、各段の伸出し量の組合せにかかわらず定格総荷重は同一である。",
      "ジブ長さを変えずに傾斜角を変えることによっても、作業半径は変化する。"
    ],
    "ans": 3,
    "feedback": [
      "使用するジブやフックの構成に対応する性能を参照する。",
      "中間ジブを組み替える方式がある。",
      "格子状に組んだ部材が荷重を分担する。",
      "伸出しの構成ごとに強度条件が異なり、性能表や機種の指定を確認する必要がある。",
      "起伏に伴い先端の水平位置が変化する。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-7",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "図は、ワイヤロープを鉛直に置いたときのストランドと素線のよりの向きを模式的に示したものである。A、B及びCのより方の組合せとして、適切なものは次のうちどれか。",
    "opts": [
      "A：ラングZより B：普通Sより C：普通Zより",
      "A：普通Zより B：ラングSより C：ラングZより",
      "A：普通Sより B：ラングZより C：ラングSより",
      "A：普通Zより B：普通Sより C：普通Zより",
      "A：ラングSより B：ラングSより C：普通Zより"
    ],
    "ans": 1,
    "feedback": [
      "Aでは向きが反対なので普通より。Bでは同じなのでラングより。",
      "AはストランドがZ方向で素線と逆。B、Cは同方向で、それぞれS方向とZ方向である。",
      "SとZはいずれもストランドの向きで決める。各欄の向きが逆である。",
      "BとCは素線とストランドのより方向が同じなのでラングより。",
      "Aは普通Zより。Cは素線とストランドのより方向が同じためラングZより。"
    ],
    "diagram": "<img loading=\"lazy\" alt=\"Aのストランドは右上がり、素線は右下がり。Bはともに右下がり。Cはともに右上がり。\" src=\"data:image/png;base64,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\">"
  },
  {
    "i": "prediction-v1-8",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "巻過防止装置と過負荷防止装置の機能に関する記述として、適切なものは次のうちどれか。",
    "opts": [
      "荷の上昇を止めていれば、ジブを倒しても過負荷の状態には移行しない。",
      "巻過防止装置が検出するのは巻上げロープの張力であり、つり具の位置は関係しない。",
      "巻過防止装置が作動する状態は、常に過負荷防止装置も作動する状態である。",
      "過負荷の判定は荷の質量だけで行われ、ジブの状態は関係しない。",
      "過負荷防止装置の判定には、荷重のほか、作業半径やジブの状態に応じた性能条件が関係する。"
    ],
    "ans": 4,
    "feedback": [
      "ジブを倒すことで作業半径が増し、許容荷重が低下する場合がある。",
      "巻過ぎはつり具とジブ先端等との接近に関する。",
      "巻過ぎと過負荷は別の危険状態である。",
      "作業半径やジブ条件により許容荷重が変わる。",
      "荷が同じでも姿勢に対する余裕は変わる。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-9",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "アウトリガーを設置して行う移動式クレーン作業に関する記述として、適切なものは次のうちどれか。",
    "opts": [
      "埋戻し箇所の近くに設置するときは、表面が硬く見えても、地盤の支持力や地下の状況を確認する必要がある。",
      "左右のアウトリガーの張出し幅が異なる場合、左右の張出し幅の平均値を用いて定格総荷重表を選ぶ。",
      "アウトリガーの下に鉄板を敷く場合には、地盤の強度を確認する必要はない。",
      "機体を水平に設置すれば、前方、側方及び後方の定格総荷重はすべて同一になる。",
      "作業中にアウトリガーの下端が沈下した場合は、つり荷を支持したままアウトリガーを操作して水平を回復するのが原則である。"
    ],
    "ans": 0,
    "feedback": [
      "表層の見た目だけでは、局部沈下や地下空洞等による支持力不足を判断できない。",
      "平均値で代用せず、実際の支持条件と作業領域に対応する性能条件を確認する。",
      "敷板は荷重の分散に役立つが、地盤が必要荷重を支持できることの確認は必要である。",
      "作業領域によって機体の安定性や定格総荷重が異なる場合がある。",
      "沈下は支持条件の異常であり、安全に作業を中止する対応が必要となる。つり荷保持中の調整を原則とはしない。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-10",
    "subject": "クレーン知識",
    "mode": "exam",
    "q": "下表は、ジブ長さ24 mにおける定格総荷重を示したものである。同じ張出し条件で作業半径8 mから9 mまで移動する。フック0.32 t及び玉掛用具0.18 tを用いるとき、両端の作業半径で許容される荷そのものの質量の上限を、張出し条件別に示した組合せは次のうちどれか。",
    "opts": [
      "α 3.98 t、β 3.58 t",
      "α 4.12 t、β 3.72 t",
      "α 3.80 t、β 3.40 t",
      "α 4.50 t、β 3.95 t",
      "α 4.30 t、β 3.90 t"
    ],
    "ans": 2,
    "feedback": [
      "フックだけを控除している。玉掛用具0.18 tも含める。",
      "玉掛用具だけを控除している。フック0.32 tも含める。",
      "半径9 mの4.30 t、3.90 tから、それぞれ0.50 tを差し引く。",
      "両方とも半径8 mのみで計算している。半径9 m側が制限となる。",
      "定格総荷重のままで、フックと玉掛用具を控除していない。"
    ],
    "diagram": "<table><caption>定格総荷重</caption><thead><tr><th scope=\"col\">作業半径</th><th scope=\"col\">7 m</th><th scope=\"col\">8 m</th><th scope=\"col\">9 m</th></tr></thead><tbody><tr><th scope=\"row\">張出し条件α</th><td>5.80 t</td><td>5.00 t</td><td>4.30 t</td></tr><tr><th scope=\"row\">張出し条件β</th><td>5.10 t</td><td>4.45 t</td><td>3.90 t</td></tr></tbody></table>"
  },
  {
    "i": "prediction-v1-11",
    "subject": "電気",
    "mode": "exam",
    "q": "エンジンに関する記述として、適切でないものは次のうちどれか。",
    "opts": [
      "ディーゼルエンジンでは、シリンダ内で空気だけを圧縮した後、燃料を噴射する。",
      "４サイクルエンジンは、クランク軸が１回転するごとに、各シリンダで１回の動力を発生する。",
      "ガソリンエンジンに比べて、ディーゼルエンジンの熱効率は、一般に、高い。",
      "移動式クレーンには、直接噴射式のディーゼルエンジンが多く用いられる。",
      "４サイクルエンジンでは、吸入、圧縮、燃焼、排気の順に作動が行われる。"
    ],
    "ans": 1,
    "feedback": [
      "圧縮により高温になった空気に燃料を噴射して燃焼させる。",
      "吸入、圧縮、燃焼、排気の１循環でピストンが２往復する。",
      "ディーゼルエンジンは空気を高い圧力まで圧縮し、一般に熱効率が高い。",
      "燃焼室に燃料を直接噴射する方式が広く用いられる。",
      "燃焼の前に圧縮を行い、燃焼後のガスを排出する。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-12",
    "subject": "電気",
    "mode": "exam",
    "q": "ディーゼルエンジンの補機、装置などに関する記述として、適切なものは次のうちどれか。",
    "opts": [
      "エアクリーナは、燃料に混入したごみや水分を取り除く。",
      "オルタネータは、バッテリの電力によってクランク軸を回し、エンジンを始動させる。",
      "グロープラグは、燃料の噴射のたびに火花を発生させて燃料に点火する。",
      "レギュレータは、燃料の噴射量を加減してエンジンの回転数を一定に保つ。",
      "ガバナは、負荷の変化に応じて燃料の噴射量を調整する。"
    ],
    "ans": 4,
    "feedback": [
      "吸入する空気を清浄にし、シリンダなどの摩耗を防ぐ。",
      "発電した電力でバッテリを充電する。",
      "燃焼室を暖め、燃料の着火を助ける。",
      "回転数が変化しても電気装置に適切な電圧を供給できるようにする。",
      "燃料の量を加減してエンジンの回転数を保つ。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-13",
    "subject": "電気",
    "mode": "exam",
    "q": "図のように、油で満たされた二つのシリンダが連絡している。ピストンＢ（直径８㎝）に１２８Ｎの力を生じさせるために、ピストンＡ（直径３㎝）に加える力の値は次のうちどれか。ただし、ピストンの下面は同一水平面上にあり、摩擦及びピストンの質量は考えないものとする。",
    "opts": [
      "54 N",
      "12 N",
      "18 N",
      "24 N",
      "48 N"
    ],
    "ans": 2,
    "feedback": [
      "５４Ｎでは、Ｂに生ずる力は３８４Ｎとなる。",
      "１２Ｎでは、Ｂに生ずる力は約８５Ｎとなる。",
      "圧力は等しい。力は面積に比例するので１２８×３×３÷（８×８）＝１８Ｎ。",
      "２４Ｎでは、Ｂに生ずる力は約１７１Ｎとなる。",
      "直径の比をそのまま掛けた値。断面積の比を用いる。"
    ],
    "diagram": "<img loading=\"lazy\" alt=\"平底で油を共有する左右のシリンダ。細いAをFで下向きに押し、太いBには上向きに128 Nが作用する。\" src=\"data:image/png;base64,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QBfSUZnJWd7iEh8fX9GHW9424+joOGPGDO3HlmTKKNPE5s2bjxo1qvBKmebOnTv3H//4h6Tuxo0bq1atqlevnrTWcrBXQiibDtlcWO68du3aHj16ZGVllVz4/v3769SpU7t27Tlz5hTe/8HDTvft25eOVi5SapX9Uiq7os2aNSuWUllPZDeTA7yAetLRI0eOtGrVytfX9+jRoxKz3EfKfqCstoX3TEtLmzx5skwi58+fb/kwBy1kmti2bduiKb148eLmzZsLXyWVbYJsKzp16nTv3j3555QpU2SQMje13Pr+++8/99xzpf64gwcPDh06tEOHDjJdlgUWHiKWfg8fPlz+HzWOEFqQUqtUplSe5bKowveAA1DpxIkT7dq1q1GjhhTrlVdeGfWITDHLfvlz27Zto4oYMmSIg4ODTCKXLl1adCJYhpIplQfKHLfofQYPHty7d29L13fu3Ck/4s0335RyX7t2LTAwcMOGDaUuWVI6bdq0f/3rX40aNWrSpMnXX39tuV5SGhQUVO5eAiqElFpl75R27tw5Pj7+0qVL58+fj46OHjFixJ07d2wbMoAKs8wmu5fw5JNPtm7d+sqVK2U8dubMmXXr1u3SpUuxx/bt2/err77S8tNLprTk8Lp167Z69WrLP6WyoaGhUlOJ6NixY2UzZa3ZktLp06dLMiMiImSu3LVrV8upGKTUHkipVfZOqaenZ3Bw8MSJE8eNG+fn5yerHykF1JOo3L59O/XnUlJSQkJCtKTU29s7Li4utQSNB5nKTenevXv79OlTeET3wcMzeIcOHVq7dm2Zbn788cclz+C1sKS0oKAgMzNTxvmrX/1K9tclzKTUHkipVfZO6bPPPitrkexjyip3+fJlWW9JKVBFSIGkQ1pS2rJly2JvOKmQslN669at119//ciRI4XXZGVlyQz17bffjoyMlIp7eHhs27at1DeYFqZULsuegdS3Tp068+fPl+0PKa10pNQqxacdHT9+vNTT8ACoVxVSKvvZy5cv37dvX9FSSji7det248YNuVK2PJ06dfL19S31kwuLplQkJiY+88wzTk5O77777vDhw0lp5SKl/5WXl5dbgjxlNab06NGjJR9u7ajLAyspBVB16J7S7OzsjRs3RkdHF57Ka9mkvPTSS4MHDy682+7dux0cHL788suSSy6WUss1Tz75pNTUz8+PlFYuUvrfAyarVq16rYRevXppSWnNmjUHDhxY7LFjxoz58MMPrdX0hx9+aNq06XPPPccRXaBq0jelOTk5sgHZtWtXZmZmzkM3b96Uf8pNEydO7NGjR+FbWb777rsmTZrExMSUXPLevXsnTZpUNKVS5Q8++MDR0VHmsqS0cpHS/zp+/Hi7du0kio0aNerWrdtvHpHaJSYmlvHAAwcO/KYIeayrq6ssp3fv3jL1LPUh0ld5lIuLi4+Pz7lz58r4jE0AelGTUln9z5w5Iy0cNGiQ7NNbsiebiA0bNjRv3jwgIOD5h/r27dulS5c9e/bIrYcOHWrVqtUnn3wiNZXQ/vnPfw4KCrK85bTo4GVpb7/99m9/+9tbt24Vralc/9Zbb8mWipRWLlL6P998883TTz8ta8XBgwdTiijjOO2DhwdhCu8pT9mdO3c2bNjw2WefTUhIsPYQ2X9csGCBTFtff/31JUuWnDp1yg7/NwBsoial33///apVq2RTEBIS8tFHH1k+Pf/69evyo8f83IwZM2Qj8+BhaGUb9cc//lG2HitWrFi9enXJL6W5f//+li1bZEoaHBy8cuXKYh/Kn5qaKg8se8uGiiKl/2P52DDLibW/4FOe5eESY1mpOnbsePLkSXuMEIAyyg7w/jIyJU1LS0tPT/9lXw6j8eMjoB0p/X/ypPziiy+8vLz8/f2tHZ61JjY2tm3btr6+vseOHbPT8AAoU8VTiqqGlP5MXl7erl27PD09+/fvr331iIuL69y5s4+Pz9dff803CAImQEpRIaS0OKnphx9+6ObmNnTo0KKfMGJNYmJi9+7dn3rqqf3799NRwBxIKSqElJYiNzd3/fr1Li4uI0eOtLzUb82lS5d69+7dqFGjzz//nHNxAdMgpagQUlq6nJyclStXOjs7jx07Ni0trdT7yDo2YMAADw+P7du3czocYCakFBVCSq3KysoKCwurX7/+m2++WfJjiZKTk4cNG9agQYPNmzfzDi3AZEgpKoSUliUjI+Ott96Sms6aNavo9zykpqaOGjXKxcXlvffeo6OA+ZBSVAgpLUd6evrkyZOlposWLbJ8VX1aWtobb7zh5OS0bNky3p4FmBIpRYWQ0vJJO4ODg6WdK1askPno1KlTHR0dFy5caCkrAPMhpagQUqpJSkrKyy+/7Ozs/Pzzz0tHZ8yYofF7fQEYkSWlzZo127dv37fWvfbaa6QUD0ipdtevX7d8c/2kSZP4cjTA3CSloaGhsr67u7s3tM7BwaFVq1akFKS0An766ac1a9akpqbqPRAAdnfkyJEIDbZv356enq73YKEzUloxfJ4RAKAYUgoAgE1IKQAANqnWKc3IyIiLi/vOns6ePctnOACKZWZm2nvVrlxavjkDVVm1Tqk8g319fRs2bOhpH7JkPz8/VhJAsdOnT7dp08Z+q3bl8vDwWLFihd6/M9ikWqf0+PHj8iQeNWrUOvsICAiQ9fnq1at6/48C1cvJkyclUSNHjrTTql2JwsLCGjRosGjRIr1/Z7BJdU+p7LdGRETYY+EFBQVTp04lpYB6lpS+//77eg+kfBcuXGjatCkpNTpSSkoBsyGlUIyUklLAbEgpFCOlpBQwG1IKxUgpKQXMhpRCMVJKSgGzIaVQjJSSUsBsSCkUI6WkFDAbUgrFSCkpBcyGlEIxUkpKAbMhpVCMlJJSwGxIKRQjpaQUMBtSCsVIKSkFzIaUQjFSSkoBsyGlUIyUklLAbEgpFCOlpBQwG1IKxUgpKQXMhpRCMVJKSgGzIaVQjJSSUsBsSCkUI6WkFDAbUgrFSCkpBcyGlEIxUkpKAbMhpVCMlJJSwGxIKRQjpaQUMBtSCsVIKSkFzIaUQjFSSkoBsyGlUIyUklLAbEgpFCOlpBQwG1IKxUgpKQXMhpRCMVJKSgGzIaVQzEgpPXXqVGBg4L59+yprgYZLaXh4+IgRI27cuFFZC4QpZWdnz5w5c9q0aRkZGXqPRR+k1EA+//zzQYMGJSQk6D0QmxgppYcPH3Z3d9+6dWtlLdBwKZ09e7aPj09SUlJlLRCmlJmZKdum/v3737t3T++x6IOUGohsgeWPFRsbq/dAbEJKSSnMhpSSUgMhpaqRUlIKLUgpKTUQUqoaKSWl0IKUklIDIaWqkVJSCi1IKSk1EFKqGiklpdCClJJSAyGlqpFSUgotSCkpNRBSqtq+ffucnJyGDBkyt5KMHTvWwcHBrimV9k+ZMqWyBty9e3cvL69z587ZY8AwjfT09J49e3p7e8+YMaOynnvGMm7cOFm1DZTSXr166f07082AAQNcXFwOHTqk95/CJkZK6aefflqvXj2ZR/pUnpYtW27fvt0eo5WUhoWFVeJQhTzh3NzcTp06ZY8BwzRkMtqxY0dZWVq0aFG5z0BjiYyM1PtPUb6kpKQePXro/avSk4eHh+z3REdH6/2nsInBUuro6LhmzZrLlUeex/Y7CJaamlqJQxV/+MMfSCnKZUmpv7//mTNnKvcZaCyGOL6dm5t75coVvX9Venr33XednJxIqTqWlFbia6WGM3v2bFKKcllSWp1fK4WBREREkFKlSCkphRakFAZCSlUjpaQUWpBSGAgpVY2UklJoQUphIKRUNVJKSqEFKYWBkFLVSCkphRakFAZCSlUjpaQUWpBSGAgpVY2UklJoQUphIKRUNVJKSqEFKYWBkFLVSCkphRakFAZCSlUjpaQUWpBSGAgpVY2UklJoQUphIKRUNVJKSqEFKYWBkFLVSCkphRakFAZCSlUjpaQUWpBSGAgpVY2UklJoQUphIKRUNVJKSqEFKYWBkFLVSCkphRakFAZCSlUjpaQUWpBSGAgpVY2UklJoQUphIKRUNVJKSqEFKYWBkFLVSCkphRakFAZCSlUjpaQUWpBSGAgpVY2UklJoQUphIKRUNVJKSqEFKYWBkFLVJKUODg5r1679sboKCQkhpSiXJaX+/v5nz57V+zkLlGPZsmWkVClJad26dT09PVtWV66urqQU5bKk9IknnvD29tb7OQuUw8PDQ+ZIpFSdffv21a9fPyAgYGJ11alTJy8vr3Pnzun9p0CVdv/+/Z49ez711FPBwcF6P2eBcvj7+7u4uBw6dEjv9cYmRkrp4cOH3d3dV65c+UN1NWHCBB8fn6SkJL3/FKjSMjMzBw0aJDU9efKk3s9ZoByLFy9u2LBhbGys3uuNTUipkZBSaEFKYSCkVDVSSkqhBSmFgZBS1UgpKYUWpBQGQkpVI6WkFFqQUhgIKVWNlJJSaEFKYSCkVDVSSkqhBSmFgZBS1UgpKYUWpBQGQkpVI6WkFFqQUhgIKVWNlJJSaEFKYSCkVDVSSkqhBSmFgZBS1UgpKYUWpBQGQkpVI6WkFFqQUhgIKVWNlJJSaEFKYSCkVDVSSkqhBSmFgZBS1UgpKYUWpBQGQkpVI6WkFFqQUhgIKVWNlJJSaEFKYSCkVDVSSkqhBSmFgZBS1UgpKYUWpBQGQkpVI6WkFFqQUhgIKVWNlJJSaEFKYSCkVDVSSkqhBSmFgZBS1UgpKYUWpBQGQkpVI6WkFFqQUhgIKVWNlJJSaEFKYSCkVDVSSkqhBSmFgZBS1UgpKYUWpBQGQkpVI6WkFFqQUhgIKVWNlJJSaEFKYSCkVDVSKilt3rz5iRMnkgHrZGerX79+pBSGQEpVI6WS0jp16rRp0+YZwLr27ds7OTmRUhgCKVWNlIaHh78MaLNgwYLTp0/r/ZwFykFKVSOliYmJ5wDN9H7CAuUjpaqRUgAwGVKqGikFAJMhpaqRUgAwGVKqGikFAJMhpaqRUgAwGVKqGikFAJPRPaUFBQV3797Nz88veVNKSkpcXFxubm65CyGlAADd6J7SM2fODBw4cN26dRLUYjd99NFH3t7eN2/eLHchpBQAoBvdU5qUlPT73//e1dU1ODg4NTW16E1btmxp0qRJcnJyuQshpQAA3eieUnH//v1ly5YFBARcvnz59u3bNx7561//6uXlFR8fX3hNRkZGqUsgpQBQTSUmJsbExCxfvjw6OlqvMVSFlIqcnByZfaanp48bN65t27btH5Ipae3atdu0aSOX27VrJ//dtWtXqQ8npQBQ7Vgi+qc//alDhw4tWrTYsGGDXiPRN6XZ2dk7duw4ePCg5dyie/fu9evXLzAwMDIycsuWLRMnTmzQoEF4eLhcXrdunaen58aNG0tdDikFgGrEElEJ2DPPPCMRnTJlyoEDB3T8xGZ9U3r79u2goCAvL69FixalpaVZUhoaGpqXl/fg56+V3rx5U35dpBQAqrXCmahE1NvbW/eIWuh+gDc1NXX+/Pldu3Y9e/YsKQUAlE4ievToUYlo+/bt69at27Nnz1WrVu3YsWNnFTBhwgRXV9e//e1vh+3p6tWrZcQlKyvr4sWL+fn5lpROnjzZMkPdsGFD48aN5Sa5fOnSpebNm5NSAKimZL41e/ZsKVaNGjVq1qzp5ub2VJUho6pVq5YUq4U9bdq0qYy4SERv3bqVm5trSWmzZs369OnTt2/fdu3ayZ5Hr1695LK/v7+joyMpBYDqKz4+fsuWLYGBgZKurl27yqx0//79X1cBs2bNkg17dHR0kj2V/PiFomQO+sILL8g0Xe4mKe3Ro0dYWJhM4oOCgpydnefMmSOX586dK7sgpBQAqjtLUAcMGODl5TV48OBt27bJNfoOSffXSi1xkUxu3rzZMiudPn16Tk6OTFUjIyObNGly48YNuZycnMxrpQCA/ymcoVaFoOqe0tzc3NDQUPlVnDt3jtOOAAAVUDhDbdy48XvvvafXMHRP6aVLl3x8fIYPH56ZmUlKAQAVJkHdvn37v//9b70GoG9K8/Pzly1b5ujoKL+EgoICS0o7d+48ZcqUqVOn9u/fX25644035PL48eNdXV1JKQCgytE3pVeuXPH19e3UqdOtW7cePPq0o6effvrFF18c9nMDBw50cnIipQCAKkfflKakpEybNi0iIsLyfaXp6ekvvfTSggULMjIysn/u2rVrXbt2jYqKKnU5pBQAoBvdXyvNzc3NycmxXJagSjKlrwUFBcXulpeXV8abakgpAEA3uqe0UpBSAIBuSKlqpBQATIaUqkZKAcBkSKlqpBQATIaUqkZKAcBkSKlqpBQATIaUqkZKAcBkSKlqpBQATIaUqkZKAcBkSKlqpBQATIaUqkZKAcBkSKlqpBQATIaUqkZKAcBkSKlqpBQATIaUqkZKAcBkSKlqpBQATIaUqkZKAcBkSKlqlpQuWbLkewCAKSxcuJCUKiUpdXV1bdmy5XMAAFPw9vb28PAgpeqcPXt29OjRwwAAJjJmzJjz58/rXRibGCml+fn5WVlZmQAAE5ENu2ze9S6MTYyUUgAAqiBSCgCATUgpAAA2IaUAANiElAIAYBNSCgCATUgpAAA2+T+5DNka1j07FgAAAABJRU5ErkJggg==\">"
  },
  {
    "i": "prediction-v1-14",
    "subject": "電気",
    "mode": "exam",
    "q": "移動式クレーンの油圧駆動装置に関する記述として、適切なものは次のうちどれか。",
    "opts": [
      "複動型片ロッド式シリンダでは、ピストンの両側で圧油の作用する面積が異なる。",
      "油圧モータは、回転運動を圧油のエネルギーに変える。",
      "油圧シリンダは、主として上部旋回体を連続して回転させるために用いられる。",
      "シリンダに送る油の量を変えても、ピストンの速度は変わらない。",
      "油圧モータは、作動油の流れる方向を変えても、回転方向を変えることができない。"
    ],
    "ans": 0,
    "feedback": [
      "ロッドのある側はロッドの断面積だけ小さくなる。",
      "この働きは油圧ポンプのものである。",
      "旋回には油圧モータを用いる。",
      "同じシリンダの同じ側では、単位時間に送る量が多いほど速く動く。",
      "正逆両方向に回転するものがある。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-15",
    "subject": "電気",
    "mode": "exam",
    "q": "油圧制御弁に関するAからDまでの記述について、適切なものを全て挙げた組合せは次のうちどれか。\nＡ　リリーフ弁は、圧力が設定値に達すると油を逃がし、回路の過大な圧力上昇を抑える。\nＢ　方向切換弁は、作動油が流れる通路を切り換える。\nＣ　流量調整弁は、通常、油圧シリンダに供給する油の流量を調整することにより、作動速度を調整する。\nＤ　逆止め弁は、両方向の流れを同じ条件で自由に通過させる。",
    "opts": [
      "B、C、D",
      "C、D",
      "A、B、C",
      "A、B、D",
      "A、C、D"
    ],
    "ans": 2,
    "feedback": [
      "リリーフ弁に関するAも適切で、Dは誤りである。",
      "A、Bが抜け、逆方向の流れを自由に通すとするDが含まれている。",
      "Aは圧力、Bは流路、Cは流量を制御する記述で、いずれも適切。Dの逆止め弁は逆方向の流れを止める。",
      "Cも適切で、Dは逆止め弁の働きを逆に捉えている。",
      "方向切換弁に関するBが適切で、Dは誤りである。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-16",
    "subject": "電気",
    "mode": "exam",
    "q": "油圧回路の異常に関するAからDのうち、適切なものを全て挙げた組合せは次のうちどれか。\nA　吸込み抵抗の増大は、ポンプの吸込み側でキャビテーションが起きる原因になり得る。\nB　作動油への空気混入は、作動のむらの原因になり得る。\nC　通常のリリーフ弁は、フィルタで捕集した異物を取り除くために作動する。\nD　内部漏れの増加により、外部への漏油が見当たらなくても機器の出力や保持性能が低下し得る。",
    "opts": [
      "A、B、C、D",
      "A、B、D",
      "A、B",
      "A、C",
      "B、C、D"
    ],
    "ans": 1,
    "feedback": [
      "Cのリリーフ弁の機能が誤り。過大な圧力を抑える弁である。",
      "吸込み抵抗、空気混入、内部漏れはいずれも回路の異常につながり得る。Cは弁の機能を取り違えている。",
      "内部漏れに関するDも適切。",
      "Cは誤り。BとDも適切。",
      "Cは誤り。吸込みに関するAも適切。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-17",
    "subject": "電気",
    "mode": "exam",
    "q": "移動式クレーンの油圧装置の保守に関するAからDまでの記述について、適切でないものを全て挙げた組合せは次のうちどれか。\nＡ　ポンプの異音や振動の有無は、異常の兆候を把握するための確認項目となる。\nＢ　高圧ホースからの微細な漏れは、油圧ホースに素手を近づけて漏れの箇所を調べるのが適切である。\nＣ　油量は、機体を水平にし、製造者が指定した姿勢・条件で確認する。\nＤ　フィルタの詰まりが生じても、油が通過している限り交換や点検の対象としなくてよい。",
    "opts": [
      "A、D",
      "C、D",
      "A、B",
      "B、D",
      "B、C"
    ],
    "ans": 3,
    "feedback": [
      "Dは不適切だが、Aは適切であり、Bが抜けている。",
      "Cは適切。漏れを素手で調べるとするBが抜けている。",
      "Bは不適切だが、Aは異常の兆候を把握する適切な点検項目である。",
      "Bは高圧噴出油による負傷のおそれがある。Dはろ過性能の低下等を見逃す。AとCは適切。",
      "Cは油面の判定条件をそろえる適切な方法である。Dも不適切である。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-18",
    "subject": "電気",
    "mode": "exam",
    "q": "移動式クレーンに使用する作動油の性状に関する記述として、適切でないものは次のうちどれか。",
    "opts": [
      "一般に温度が上がると、作動油の粘度は低下する。",
      "粘度が低過ぎると、機器内部で油が漏れやすくなり、容積効率を低下させることがある。",
      "低温で粘度が高過ぎると、吸込み抵抗が増してポンプに悪影響を及ぼすことがある。",
      "採取した油が乳白色を呈している場合、水分の混入などが疑われる。",
      "作動油は、温度の変化による粘度の変化が大きいものほど適している。"
    ],
    "ans": 4,
    "feedback": [
      "作動油は一般に温度の上昇に伴って流れやすくなる。",
      "内部すき間を通る漏れが増え、効率が下がり得る。",
      "高粘度では吸込み抵抗が増加する。",
      "水分の混入や乳化などによる色調変化が考えられる。",
      "適度な粘度を保つため、温度による粘度の変化の小さいものが適している。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-19",
    "subject": "電気",
    "mode": "exam",
    "q": "電圧２４Ｖのバッテリに電気抵抗４８Ωの電気装置を接続したとき、この装置に流れる電流の値に最も近いものは次のうちどれか。",
    "opts": [
      "0.05 A",
      "0.2 A",
      "0.5 A",
      "2 A",
      "5 A"
    ],
    "ans": 2,
    "feedback": [
      "電流は電圧を電気抵抗で除して求める。２４÷４８＝０.５Ａ。 このため、0.05 Aにはならない。",
      "電流は電圧を電気抵抗で除して求める。２４÷４８＝０.５Ａ。 このため、0.2 Aにはならない。",
      "電流は電圧を電気抵抗で除して求める。２４÷４８＝０.５Ａ。",
      "電流は電圧を電気抵抗で除して求める。２４÷４８＝０.５Ａ。 このため、2 Aにはならない。",
      "電流は電圧を電気抵抗で除して求める。２４÷４８＝０.５Ａ。 このため、5 Aにはならない。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-20",
    "subject": "電気",
    "mode": "exam",
    "q": "感電及び電気による災害の防止に関するAからDまでの記述について、適切なものを全て挙げた組合せは次のうちどれか。\nＡ　高圧の送電線では、ジブ等が電線に直接触れなくても、接近によって放電が生じることがある。\nＢ　人体を流れる電流による傷害の程度は、電流の大きさだけで決まり、通電時間や通電経路は影響しない。\nＣ　皮膚が湿っていると、乾いている場合に比べ、同一電圧の下でも人体を流れる電流が大きくなることがある。\nＤ　アークの熱によって人体に熱傷が生じることがある。",
    "opts": [
      "A、C、D",
      "A、B、C",
      "A、B、D",
      "B、C、D",
      "C、D"
    ],
    "ans": 0,
    "feedback": [
      "Aは接近放電、Cは皮膚抵抗、Dはアーク熱の説明で適切。Bは通電時間と経路の影響を無視している。",
      "Bは不適切で、アーク熱に関するDが抜けている。",
      "Bは不適切で、湿潤状態に関するCが抜けている。",
      "Bは不適切で、高圧電路への接近に関するAが抜けている。",
      "C、Dは適切だが、接近放電に関するAも適切である。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-21",
    "subject": "関係法令",
    "mode": "exam",
    "q": "つり上げ荷重が6 tである移動式クレーンの製造許可及び検査に関する記述として、法令上、正しいものは次のうちどれか。ただし、経過措置又は例外的な取扱いに該当しないものとする。",
    "opts": [
      "設計審査を受ければ、製造の許可を受ける手続は省略できる。",
      "製造許可を行うのは、設計審査を行った登録設計審査等機関である。",
      "製造した者は、原則として、当該機械の設計審査を行った登録設計審査等機関の製造検査を受ける。",
      "検査証の有効期間を更新するための性能検査は、製造検査を担当した登録設計審査等機関に限り行う。",
      "製造許可に係る設計審査は、登録性能検査機関が行う。"
    ],
    "ans": 2,
    "feedback": [
      "設計審査と製造許可は別の手続である。同規則第53条、第53条の2参照。",
      "規則上の製造許可は所轄都道府県労働局長が行う。同規則第53条参照。",
      "2026年4月施行の改正後の手続。同規則第55条第1項参照。",
      "性能検査は原則として登録性能検査機関が行う。安衛法第41条第2項、クレーン等安全規則第81条、第84条参照。",
      "設計審査を行うのは登録設計審査等機関である。クレーン等安全規則第53条の2参照。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-22",
    "subject": "関係法令",
    "mode": "exam",
    "q": "つり上げ荷重が8 tである移動式クレーンの検査証に関する記述として、法令上、誤っているものは次のうちどれか。",
    "opts": [
      "事業者は、移動式クレーンによる作業を行うときは、その機械に検査証を備え付ける。",
      "使用を廃止したときは、廃止の日から30日以内に検査証を所轄都道府県労働局長へ返還する。",
      "検査証の有効期間は原則として2年であるが、検査の結果によって2年未満とされることがある。",
      "つり上げ荷重を3 t未満に変更したときは、検査証の返還が必要である。",
      "製造検査又は使用検査に合格した移動式クレーンについて、検査証が交付される。"
    ],
    "ans": 1,
    "feedback": [
      "対象機械に検査証を備え付ける。同規則第63条参照。",
      "返還は遅滞なく、所轄労働基準監督署長に行う。同規則第93条参照。",
      "製造検査又は使用検査の結果により短縮され得る。同規則第60条参照。",
      "使用廃止に加え、3 t未満への変更も返還事由である。同規則第93条参照。",
      "両検査の合格が検査証の交付に結び付く。同規則第59条参照。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-23",
    "subject": "関係法令",
    "mode": "exam",
    "q": "法令上の運転資格等について、AからDのうち正しいものを全て挙げた組合せは次のうちどれか。ただし道路上を走行させる運転を除き、特別教育を受けた者は免許及び技能講習の資格を別に有しないものとする。\nA　つり上げ荷重0.9 tの移動式クレーンの運転業務について、事業者は労働者に当該運転の特別教育を行う。\nB　つり上げ荷重ちょうど1 tの移動式クレーンの運転には、当該運転の特別教育だけで就ける。\nC　つり上げ荷重4.9 tの移動式クレーンは、小型移動式クレーン運転技能講習修了者に運転させることができる。\nD　つり上げ荷重5 tの機械で実際につる荷が1 t未満なら、同技能講習修了者に運転させることができる。",
    "opts": [
      "A、C",
      "A、C、D",
      "B、C",
      "B、D",
      "A、B"
    ],
    "ans": 0,
    "feedback": [
      "クレーン等安全規則第67条、第68条。1 t未満と1 t以上5 t未満を区別する。Dの機械は5 t以上の区分。",
      "Dは誤り。資格区分は実際の荷の質量を基準にしない。",
      "Cは正しいがBは誤り。Aが抜けている。",
      "B、Dとも誤り。基準値は1 t未満、5 t未満という境界を含めて判断する。",
      "Bは誤り。1 tちょうどは小型の区分に入る。Cが正しい。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-24",
    "subject": "関係法令",
    "mode": "exam",
    "q": "移動式クレーンの使用上の制限に関するAからDまでの記述について、法令上、誤っているものを全て挙げた組合せは次のうちどれか。\nＡ　作業指揮者の直接の指揮下であれば、通常の荷役作業で定格荷重を超えて使用できる。\nＢ　ジブの傾斜角について、つり上げ荷重3 t以上の機械では、明細書に記載された範囲を超えて使用してはならない。\nＣ　軟弱な地盤で転倒のおそれがある場合でも、転倒防止に必要な広さ及び強度を有する鉄板等を敷設し、その上に移動式クレーンを設置したときは、使用できる場合がある。\nＤ　合図を行う者に荷を見張らせれば、運転者は荷をつったまま運転位置を離れることができる。",
    "opts": [
      "A、B",
      "B、C",
      "B、D",
      "C、D",
      "A、D"
    ],
    "ans": 4,
    "feedback": [
      "ジブ傾斜角を明細書の範囲に収めるというBは正しい。Dが誤りである。",
      "B、Cはいずれも使用上の規定に沿う。",
      "Dは誤りだが、Bは正しい。定格荷重超過に関するAも誤りである。",
      "Cの所定の転倒防止措置に関する記述は正しい。Aが抜けている。",
      "通常の荷役での定格荷重超過と、つり荷を保持したままの離席は認められない。B、Cは規定に沿う。同規則第69条、第70条、第70条の3、第75条参照。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-25",
    "subject": "関係法令",
    "mode": "exam",
    "q": "移動式クレーンの使用に関する記述として、法令上、正しいものは次のうちどれか。",
    "opts": [
      "つり荷を保持している間、合図者が運転席に残れば運転者は運転位置を離れることができる。",
      "事業者が定格荷重を常時知ることができるようにしなければならない者は、運転者に限られる。",
      "アウトリガーを最大限に張り出せないときは、張出し幅に応じた定格荷重を掛けることが確実なら例外が適用される。",
      "つり上げ荷重3 t未満の機械では、製造者が指定したジブ傾斜角の範囲を超えて使用してはならない。",
      "運転者に単独で作業を行わせる場合も、合図を行う別の者を必ず指名しなければならない。"
    ],
    "ans": 3,
    "feedback": [
      "つり荷をつったまま運転位置を離れてはならない。同第75条。",
      "玉掛けをする者も含まれる。クレーン等安全規則第70条の2。",
      "定格荷重を下回ることが確実に見込まれる必要がある。同第70条の5。",
      "クレーン等安全規則第70条。3 t未満の場合の傾斜角は製造者が指定する。",
      "運転者に単独で作業を行わせる場合はただし書の対象。同第71条。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-26",
    "subject": "関係法令",
    "mode": "exam",
    "q": "移動式クレーンにより荷をつり上げているとき、作業従事者をつり荷の下に立ち入らせることについて、次のうち、示された条件だけでクレーン等安全規則第74条の2に定める立入禁止の場面に該当するものは次のうちどれか。ただし、各肢に記載されたもの以外の禁止条件はないものとする。",
    "opts": [
      "つりチェーンを荷の玉掛け用アイボルトに通して掛け、動力によって荷を保持している。",
      "つりクランプ2個で異なる箇所をつかみ、動力によって荷を保持している。",
      "ハッカー2個を用いて玉掛けをし、動力によって荷を保持している。",
      "ワイヤロープを荷の玉掛け用の穴に通して掛け、動力によって荷を保持している。",
      "2本のワイヤロープを荷の専用つり金具2か所に掛け、動力によって荷を保持している。"
    ],
    "ans": 2,
    "feedback": [
      "アイボルト等に通している場合は、つりチェーン等による1か所玉掛けの規定で除外される場合がある。",
      "つりクランプの個数だけで判定する場合、同条の対象は1個を用いる場合である。",
      "ハッカーを用いて玉掛けした荷は、使用個数にかかわらず同条の対象となる。",
      "玉掛け用の穴等に通している場合は、ワイヤロープ等による1か所玉掛けの規定で除外される場合がある。",
      "2か所の専用つり金具に掛け、動力によって保持していることだけでは、同条の列挙条件に該当しない。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-27",
    "subject": "関係法令",
    "mode": "exam",
    "q": "玉掛用具に関する次の状態のうち、示された条件だけで、クレーン等安全規則の定める使用禁止の基準に該当するものは次のうちどれか。",
    "opts": [
      "玉掛用ワイヤロープの安全係数がちょうど6である。",
      "ワイヤロープ1よりの間におけるフィラ線を除いた素線の切断数が、当該素線数の9％である。",
      "ワイヤロープの直径の減少が公称径のちょうど7％である。",
      "つりチェーンの伸びが製造されたときの長さの4％である。",
      "つりチェーンのリンク断面の直径が、製造されたときの直径から11％減少している。"
    ],
    "ans": 4,
    "feedback": [
      "第213条は安全係数6以上を求めるため、この値は基準を満たす。",
      "第215条の切断基準は10％以上。",
      "同条の減少基準は7％を超えるもの。",
      "第216条の伸びの基準は5％を超えるもの。",
      "第216条。リンク断面の直径が製造時より10％を超えて減少したつりチェーンは使用できない。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-28",
    "subject": "関係法令",
    "mode": "exam",
    "q": "定期自主検査を要する移動式クレーンについて、月次自主検査を実施した後、計画により14か月使用を休止した。休止中は年次・月次自主検査を行っていない。自主検査と点検の扱いに関する記述として、法令上、正しいものは次のうちどれか。",
    "opts": [
      "再使用時の自主検査の結果は記録するが、保存期間は1年である。",
      "再使用に際して、年次及び月次の自主検査に係る所定の事項を検査し、作業を行う日には作業開始前点検を行う。",
      "14か月の休止中に年次自主検査を行わなかった場合、再使用に際し年次自主検査を実施する義務も免除される。",
      "再使用に際して年次自主検査を行えば、作業開始前点検の義務はなくなる。",
      "休止中に月次自主検査を行っていなければ、再使用後1か月を経過する日までに行えばよい。"
    ],
    "ans": 1,
    "feedback": [
      "第79条。定期自主検査結果の保存期間は3年間。",
      "クレーン等安全規則第76条から第78条。休止期間中の例外と再使用時の措置を区別する。",
      "第76条第2項は使用再開時の検査を求める。",
      "第78条の点検は別途必要である。",
      "第77条第2項。再使用の際に行う。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-29",
    "subject": "関係法令",
    "mode": "exam",
    "q": "移動式クレーンの検査及び荷重試験に関する記述として、法令上、誤っているものは次のうちどれか。",
    "opts": [
      "性能検査では、各部分の構造及び機能を点検するほか、荷重試験を行う。",
      "年次自主検査で荷重試験を行う場合は、定格荷重に相当する荷をつり、所定の作動を定格速度で行う。",
      "検査証の有効期間を超えて使用を休止した対象機械を再び使用する場合、使用再開検査の対象となる。",
      "製造検査の荷重試験では、原則として、つり上げ荷重の1.25倍に相当する荷重の荷を用いる。",
      "製造検査の安定度試験では、定格荷重の1.27倍に相当する荷重の荷をつり、安定に関して最も不利な条件で地切りする。"
    ],
    "ans": 3,
    "feedback": [
      "性能検査には所定の荷重試験が含まれる。同規則第81条参照。",
      "年次自主検査の荷重試験は定格荷重相当で行う。同規則第76条参照。",
      "所定の使用休止後の再開には使用再開検査が必要。同規則第89条、第90条参照。",
      "基準となるのは「定格荷重」であり、「つり上げ荷重」ではない。同規則第55条参照。",
      "安定度試験は荷重試験と倍率及び試験条件が異なる。同規則第55条参照。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-30",
    "subject": "関係法令",
    "mode": "exam",
    "q": "移動式クレーン運転士の免許証に関するAからDまでの記述について、法令上、正しいものを全て挙げた組合せは次のうちどれか。\nＡ　免許に係る就業制限業務に従事するときは、当該資格を証する書面を携帯する。\nＢ　免許に係る業務に就いている者が免許証を紛失したときは、再交付を受ける必要がある。\nＣ　免許に係る業務に就いている者が氏名を変更しても、免許証の書替えを受ける必要はない。\nＤ　免許証を他人に貸与すると、免許の取消し又は効力の一時停止の対象となり得る。",
    "opts": [
      "A、B、D",
      "A、C、D",
      "B、C、D",
      "C、D",
      "A、B、C"
    ],
    "ans": 0,
    "feedback": [
      "Aは安衛法第61条第3項、Bは安衛則第67条第1項、Dは安衛法第74条第2項及び安衛則第66条に対応する。",
      "Cは誤りで、紛失による再交付を定めるBが抜けている。",
      "Cは誤りで、資格証明書面の携帯に関するAが抜けている。",
      "Dは正しいがCは誤り。A、Bも正しい。",
      "Cは誤り。氏名を変更した場合には書替えを受ける。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-31",
    "subject": "力学",
    "mode": "exam",
    "q": "一点に互いに直角に作用する１２ｋＮ及び９ｋＮの二つの力がある。これらの合力の大きさの値に最も近いものは次のうちどれか。",
    "opts": [
      "3 kN",
      "15 kN",
      "18 kN",
      "21 kN",
      "25 kN"
    ],
    "ans": 1,
    "feedback": [
      "直角をなすので、１２×１２＋９×９＝２２５の平方根から１５ｋＮとなる。 このため、3 kNにはならない。",
      "直角をなすので、１２×１２＋９×９＝２２５の平方根から１５ｋＮとなる。",
      "直角をなすので、１２×１２＋９×９＝２２５の平方根から１５ｋＮとなる。 このため、18 kNにはならない。",
      "直角をなすので、１２×１２＋９×９＝２２５の平方根から１５ｋＮとなる。 このため、21 kNにはならない。",
      "直角をなすので、１２×１２＋９×９＝２２５の平方根から１５ｋＮとなる。 このため、25 kNにはならない。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-32",
    "subject": "力学",
    "mode": "exam",
    "q": "図のように、長さ4.0 m、質量20 kgの一様な棒ABを点Oで支持し、A及びBに荷をつるす。この棒が水平につり合っているとき、Bの荷の質量mはいくらか。ただし、つり具の質量は無視し、重力の加速度は各物体で等しいものとする。",
    "opts": [
      "34 kg",
      "50 kg",
      "20 kg",
      "26 kg",
      "30 kg"
    ],
    "ans": 3,
    "feedback": [
      "棒の重さのモーメントの向きを逆にして加えている。",
      "荷の質量だけを等しくしており、腕の長さと棒の重さを反映していない。",
      "右側の腕を誤って扱っている。Bまでの距離は2.5 m。",
      "棒自身の作用を含めたOまわりのつり合いは、右辺の荷のモーメントが65 kg相当・mとなるため、この値が正答。",
      "棒の重さを無視して75÷2.5としている。"
    ],
    "diagram": "<img loading=\"lazy\" alt=\"水平な棒の左端Aに50 kg、右端Bにmをつるす。A–Bは4.0 m、A–支点Oは1.5 m。\" src=\"data:image/png;base64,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+cyZMwVzSKku2rVr10svvRQUFKQ206msrBw3bpyxsXFKSgpfYwPgcEGnGUZpaSltU+bk5FA3Bg4cmJyczPfQ2kvngy6VSufMmVNSUkKr1tmzZ5uamqpu7IOWBQQEdOrUKSwsTO18mrB//PHHr7zyym+//cbLwACUuKDTpiQVY/r06bThaGdn9/PPP9fW1vI9tPbS7aDTNPCnn3766quvsrOzaTV78OBBSsbq1at1fbtJd3399dc0Q//+++/VzlcoFB988IG+vn5cXBwvAwNQ4oI+YMCA3NxciURCW42zZs3q06cPvW51PR26HXTaXJo6deqMGTP8G/n5+fXt25c2nfLz8/keWgd19OhRPT29VatWqb0xysrKXF1de/funZmZydfYADhN96EXFBQMGjTIxsZG19Oh20G/ePHi0qVLlb9/own7nj17OnfuvH//fn4H1mHl5eXRCvWtt95SO9xILBYbGRlNmTIFR6MD75oGXSaT0YtWADtsdTjojx8/9vHxOXfunOqZ9+7ds7S0HDFiRElJCV8D68hoYh4aGtqrV6/Dhw8rfy9aWVm5cOFCev+IRCJ+hwfQ0JjvkSNHqgadpoYmJiajR4/W9eOedTXoVVVVERERtAkfFRVVXV3NnUk1SUtLe/XVV19++eXNmzfjCDle0IqWmk7vDXoKrly5QmtcX19fDw+Py5cv6/pBviAApaWlMTExZmZmtMkYGBh44MCBFStWODs7jxkz5vr163yPrr10Neg06eNikZSURHHnzqSg37x58/z583FxcfHx8WVlZfwOssOicOfl5dG6dteuXcHBwRcuXMDKFRhB2+6JiYlxKi5duiQWiysqKvgemgboatABAEANgg4AIBBCCHphYeHatWs9PDz8/PyuX7+OHbUskMvloaGhEyZM+Oijj3799VfBfIEACAaFQiQS+fr6enp6rl+/XiKR8D0iDdD5oMtksnfffffFF198odGAAQOSkpJKgVcPHz5cvXp1586duSfF0NAwIiKC70EB/D8UCmtra+4lSgHx8vKimPDds/bS+aDHxsb+9a9/feG//vKXv1hZWTkCr/7+97+/8sorL6jo0aOHg4MD3+MCeIJCQblQvkQpI2fOnOG7Z+2l80E/cuTISy+99AIAQDtQRgTwhQo6H/S0tDQzMzPls6Knp+fv7x8KvAoODqb5uPJJoXnQ+PHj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\">"
  },
  {
    "i": "prediction-v1-33",
    "subject": "力学",
    "mode": "exam",
    "q": "長さ３ｍ、幅２ｍ、厚さ０.２ｍの鋼板２枚の質量の合計に最も近いものは次のうちどれか。ただし、鋼１㎥の質量は７.８５ｔとする。",
    "opts": [
      "18.84 t",
      "9.42 t",
      "4.71 t",
      "15.7 t",
      "37.68 t"
    ],
    "ans": 0,
    "feedback": [
      "体積は３×２×０.２×２＝２.４㎥。２.４×７.８５＝１８.８４ｔ。",
      "体積は３×２×０.２×２＝２.４㎥。２.４×７.８５＝１８.８４ｔ。 このため、9.42 tにはならない。",
      "体積は３×２×０.２×２＝２.４㎥。２.４×７.８５＝１８.８４ｔ。 このため、4.71 tにはならない。",
      "体積は３×２×０.２×２＝２.４㎥。２.４×７.８５＝１８.８４ｔ。 このため、15.7 tにはならない。",
      "体積は３×２×０.２×２＝２.４㎥。２.４×７.８５＝１８.８４ｔ。 このため、37.68 tにはならない。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-34",
    "subject": "力学",
    "mode": "exam",
    "q": "図のように、固体の物体が支持面上で右に傾き、底面右端Oだけで床面に接している。重心Gを通る重力の作用線はOの右側にあり、物体は一瞬静止している。Oまわりの重力のモーメントに関する記述として、適切なものは次のうちどれか。ただし、Oは滑らないものとする。",
    "opts": [
      "重力はOの右側に作用するため、物体を元の姿勢に戻す向きのモーメントを生じる。",
      "モーメントの大きさは、重力の大きさに、OからGまでの斜めの距離を乗じて求める。",
      "重力は物体をさらに右に転倒させる向きに働き、モーメントの大きさは、重力とOからその作用線までの水平距離の積である。",
      "重力はOを通って鉛直下方に作用するため、モーメントは零である。",
      "物体が一瞬静止しているので、Oまわりのモーメントは零である。"
    ],
    "ans": 2,
    "feedback": [
      "Oの右側に鉛直下向きの力が作用すると、時計回りとなり傾きを増す。",
      "用いるのは、支点から作用線への垂直距離。ここでは水平距離に当たる。",
      "重力の作用線が支点の右側を通るので時計回り。その腕の長さは水平距離である。",
      "重力の作用線は重心Gを通り、図ではOの右側にある。",
      "瞬間の速度が零でも、モーメントが零とは限らない。"
    ],
    "diagram": "<img loading=\"lazy\" alt=\"床に接する点Oの右側を、重心Gから下向きの重力の作用線が通る。\" src=\"data:image/png;base64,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\">"
  },
  {
    "i": "prediction-v1-35",
    "subject": "力学",
    "mode": "exam",
    "q": "移動式クレーンが一定の速さで旋回し、２０秒間に１回転した。旋回中心から８ｍの位置にある点の速さの値に最も近いものは次のうちどれか。ただし、円周率は３.１４とする。",
    "opts": [
      "0.4 m/s",
      "0.8 m/s",
      "1.26 m/s",
      "1.6 m/s",
      "2.51 m/s"
    ],
    "ans": 4,
    "feedback": [
      "円周を１回転に要する時間で除する。２×３.１４×８÷２０≒２.５１ｍ／ｓ。 このため、0.4 m/sにはならない。",
      "円周を１回転に要する時間で除する。２×３.１４×８÷２０≒２.５１ｍ／ｓ。 このため、0.8 m/sにはならない。",
      "円周を１回転に要する時間で除する。２×３.１４×８÷２０≒２.５１ｍ／ｓ。 このため、1.26 m/sにはならない。",
      "円周を１回転に要する時間で除する。２×３.１４×８÷２０≒２.５１ｍ／ｓ。 このため、1.6 m/sにはならない。",
      "円周を１回転に要する時間で除する。２×３.１４×８÷２０≒２.５１ｍ／ｓ。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-36",
    "subject": "力学",
    "mode": "exam",
    "q": "水平床上の物体の重力の大きさが600 Nである。この物体を水平方向に押す力を徐々に増加させて動かす。静止摩擦係数は0.40、運動摩擦係数は0.25である。動き始める直前と、動き始めた直後に同じ大きさの力を加え続けたときの、水平方向の合力の組合せとして適切なものは次のうちどれか。",
    "opts": [
      "直前240 N、直後90 N",
      "直前240 N、直後150 N",
      "直前0 N、直後150 N",
      "直前0 N、直後90 N",
      "直前90 N、直後0 N"
    ],
    "ans": 3,
    "feedback": [
      "直後は正しい。直前の240 Nは静止摩擦力に打ち消される。",
      "これらはそれぞれの摩擦力の値。問うのは外力と摩擦力の差。",
      "直後150 Nは運動摩擦力であり、合力は外力との差になる。",
      "直前まで静止している。外力240 Nを維持すると直後は240－0.25×600＝90 N。",
      "直前と直後が逆。摩擦力が減るのは滑り始めた後である。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-37",
    "subject": "力学",
    "mode": "exam",
    "q": "物体及び機械部分に作用する荷重に関する記述として、適切でないものは次のうちどれか。",
    "opts": [
      "材料は、一定の荷重を一度受けただけでは破断しない場合でも、荷重が繰り返し作用することにより疲労破壊することがある。",
      "両振り荷重は、作用方向を変えずに、零と一定の最大値との間を繰り返し変化する荷重である。",
      "つり荷を巻下げ中に急制動すると、ワイヤロープに静止時より大きな張力が作用することがある。",
      "緩んだワイヤロープを急に張る操作では、衝撃荷重が生じることがある。",
      "棒を軸方向に引っ張り、伸ばそうとする荷重は引張荷重である。"
    ],
    "ans": 1,
    "feedback": [
      "繰返しによる疲労では、き裂が発生・進展して破断し得る。",
      "その例は片振り荷重である。両振りでは正負両側に変化する。",
      "急制動では、荷の慣性による負荷が加わり得る。",
      "荷が動き始めるまでにロープが急に張ると、短時間に大きな力が生じ得る。",
      "引張荷重は部材を引き離す向きに作用する。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-38",
    "subject": "力学",
    "mode": "exam",
    "q": "直径0.80 m、高さ0.60 mの中実の円柱を同じ長さの2本のワイヤロープで左右対称につる。材料の密度は7.20 t/m³、つり金具の総質量は0.20 tであり、この金具はつり荷とともにロープで支持される。ロープのなす角は120°である。ロープ1本の張力に最も近いものは次のうちどれか。円周率は3.14、重力の加速度は9.8 m/s²、ロープの質量は無視する。",
    "opts": [
      "約23.2 kN",
      "約46.5 kN",
      "約11.6 kN",
      "約13.4 kN",
      "約21.3 kN"
    ],
    "ans": 0,
    "feedback": [
      "円柱の質量は３.１４×０.４０²×０.６０×７.２０≒２.１７ｔ。金具を含めて約２.３７ｔ。２本の張力の鉛直成分の和は２Ｔ×ｃｏｓ６０°＝Ｔ。よってＴ≒２３.２ｋＮ。",
      "全重量をcos60°だけで割った値。2本分の鉛直成分を合算する。",
      "全重量の半分の値。各ロープが負担する鉛直成分に相当する。",
      "鉛直成分に cos30° を使った値。ロープが鉛直となす角は60°である。",
      "円柱だけの重量に近い。ロープが支えるつり金具も含める。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-39",
    "subject": "力学",
    "mode": "exam",
    "q": "断面積が４００㎟の鋼材に３２ｋＮの引張荷重が作用するとき、鋼材に生ずる引張応力の値に最も近いものは次のうちどれか。",
    "opts": [
      "0.08 N/mm²",
      "8 N/mm²",
      "80 N/mm²",
      "125 N/mm²",
      "800 N/mm²"
    ],
    "ans": 2,
    "feedback": [
      "３２ｋＮは３２０００Ｎである。３２０００÷４００＝８０Ｎ／㎟。 このため、0.08 N/mm²にはならない。",
      "３２ｋＮは３２０００Ｎである。３２０００÷４００＝８０Ｎ／㎟。 このため、8 N/mm²にはならない。",
      "３２ｋＮは３２０００Ｎである。３２０００÷４００＝８０Ｎ／㎟。",
      "３２ｋＮは３２０００Ｎである。３２０００÷４００＝８０Ｎ／㎟。 このため、125 N/mm²にはならない。",
      "３２ｋＮは３２０００Ｎである。３２０００÷４００＝８０Ｎ／㎟。 このため、800 N/mm²にはならない。"
    ],
    "diagram": ""
  },
  {
    "i": "prediction-v1-40",
    "subject": "力学",
    "mode": "exam",
    "q": "図（１）から（５）のような滑車を用いて、質量ｍの荷をつり上げるとき、荷を支えるために必要な力Ｆを求める式として、適切でないものは次のうちどれか。ただし、ｇは重力の加速度とし、滑車及びワイヤロープの質量並びに摩擦は考えないものとする。",
    "opts": [
      "F＝mg/3",
      "F＝mg/5",
      "F＝mg",
      "F＝mg/2",
      "F＝mg/2"
    ],
    "ans": 3,
    "feedback": [
      "荷の側に固定された１本と、滑車の両側の２本で支える。",
      "荷とともに動く滑車２個に掛かる４本と、枠に固定した１本で支える。",
      "上の滑車は引く方向を変えるだけなのでＦ＝ｍｇとなる。",
      "４本で荷を支えるので４Ｆ＝ｍｇ。正しい式はＦ＝ｍｇ／４である。",
      "荷とともに動く滑車の両側の２本で荷を支える。"
    ],
    "diagram": "",
    "choiceFigures": [
      "<img style=\"display:block;width:100%;max-width:155px;height:auto;margin:auto\" loading=\"lazy\" alt=\"選択肢1の滑車図\" src=\"data:image/png;base64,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\">",
      "<img style=\"display:block;width:100%;max-width:155px;height:auto;margin:auto\" loading=\"lazy\" alt=\"選択肢2の滑車図\" src=\"data:image/png;base64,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\">",
      "<img style=\"display:block;width:100%;max-width:155px;height:auto;margin:auto\" loading=\"lazy\" alt=\"選択肢3の滑車図\" src=\"data:image/png;base64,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\">",
      "<img style=\"display:block;width:100%;max-width:155px;height:auto;margin:auto\" loading=\"lazy\" alt=\"選択肢4の滑車図\" src=\"data:image/png;base64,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\">",
      "<img style=\"display:block;width:100%;max-width:155px;height:auto;margin:auto\" loading=\"lazy\" alt=\"選択肢5の滑車図\" src=\"data:image/png;base64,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\">"
    ]
  }
];